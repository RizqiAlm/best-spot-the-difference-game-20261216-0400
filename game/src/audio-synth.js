// audio-synth.js — every sound synthesised with WebAudio, no audio files:
// found chimes climb with the streak, wrong taps thud, hints sweep, and a
// distant whistle and dawn birds keep the station alive between hunts.

let ctx = null;
let master = null;
let ambienceTimer = 0;

function ensureContext() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  ctx = new AudioCtor();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  return ctx;
}

/** One enveloped oscillator note. */
function tone(freq, start, duration, type = 'sine', volume = 0.22, glideTo = null) {
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, start + duration);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

/** Short filtered noise burst, for thuds and paper rustles. */
function noise(start, duration, volume = 0.12, cutoff = 900) {
  if (!ctx) return;
  const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  const gain = ctx.createGain();
  gain.gain.value = volume;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start(start);
}

export const audio = {
  unlock() {
    ensureContext();
  },

  /** Found one: a bright chime that climbs with the streak multiplier. */
  found(multiplier = 1) {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    const ladder = [523.25, 587.33, 659.25, 783.99, 880.0];
    const base = ladder[Math.min(ladder.length - 1, multiplier - 1)];
    tone(base, now, 0.34, 'sine', 0.26);
    tone(base * 1.5, now + 0.07, 0.4, 'sine', 0.2);
    tone(base * 2, now + 0.14, 0.46, 'triangle', 0.14);
    noise(now, 0.08, 0.05, 5200);
  },

  /** Wrong tap: a soft wooden thud, never a harsh buzz. */
  wrong() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    tone(146.83, now, 0.22, 'triangle', 0.24, 98);
    noise(now, 0.14, 0.1, 700);
  },

  /** Hint: a searching sweep that lands on a gentle ping. */
  hint() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    tone(392, now, 0.55, 'sine', 0.13, 1174.66);
    tone(1174.66, now + 0.55, 0.3, 'sine', 0.16);
  },

  /** Scene cleared: a small station-platform fanfare. */
  clear() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      tone(freq, now + i * 0.13, 0.5, 'triangle', 0.22);
      tone(freq / 2, now + i * 0.13, 0.5, 'sine', 0.1);
    });
    noise(now + 0.7, 0.4, 0.05, 6000);
  },

  /** Time ran out: two low, kind notes. */
  timeUp() {
    if (!ensureContext()) return;
    const now = ctx.currentTime;
    tone(329.63, now, 0.4, 'triangle', 0.2);
    tone(261.63, now + 0.32, 0.7, 'triangle', 0.2);
  },

  tap() {
    if (!ensureContext()) return;
    tone(740, ctx.currentTime, 0.09, 'triangle', 0.12);
  },

  /**
   * Ambient station life while hunting: an occasional bird chirp and, now
   * and then, a far-off train whistle. Driven from the game loop with the
   * frame delta; silent until sound is unlocked.
   */
  ambience(dt) {
    if (!ctx || ctx.state !== 'running') return;
    ambienceTimer -= dt;
    if (ambienceTimer > 0) return;
    ambienceTimer = 3.5 + Math.random() * 5;
    const now = ctx.currentTime;
    if (Math.random() < 0.72) {
      // Bird: two quick descending chirps.
      const base = 2400 + Math.random() * 900;
      tone(base, now, 0.11, 'sine', 0.045, base * 0.78);
      tone(base * 1.08, now + 0.16, 0.1, 'sine', 0.04, base * 0.82);
      if (Math.random() < 0.5) tone(base * 0.94, now + 0.32, 0.12, 'sine', 0.035, base * 0.75);
    } else {
      // Distant whistle: two soft held tones a third apart.
      tone(659.25, now, 0.9, 'sine', 0.035);
      tone(830.61, now + 0.05, 0.85, 'sine', 0.028);
    }
  },
};
