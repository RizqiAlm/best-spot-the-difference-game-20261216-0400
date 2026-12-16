// main.js — Stasiun Kecil: Satu Peron Berbohong! Two near-identical
// pictures side by side; one is lying. Hunt with a brass magnifying lens,
// keep FOCUS alive, build a streak, spend FOCUS on a shrinking hint ring.
// Eight scenes, three difficulties, stars saved locally, fully offline.
// ?shot=cover|hint|album|clear stages a deterministic screenshot moment.

import { SCENES, DIFFICULTIES } from './scenes.js';
import { SCENE_W, SCENE_H, circle, ring, rr, fillRR, line } from './paint-kit.js';
import { audio } from './audio-synth.js';

const VIEW_W = 1280;
const VIEW_H = 800;
const PANEL_Y = 152;
const PANEL_X = [28, 652];
const LENS_R = 92;
const SAVE_KEY = 'stasiun-kecil-album-v1';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const g = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

// -- state

const album = loadAlbum();
let screen = 'album'; // 'album' | 'hunt' | 'clear' | 'timeup'
let difficultyIndex = 1; // Peron
let hunt = null;
let pointer = { x: 1050, y: 508, seen: false };
let buttons = [];
let shakeUntil = 0;
let lastFrame = performance.now();

function loadAlbum() {
  const fallback = { stars: SCENES.map(() => 0), unlocked: 1 };
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.stars)) return fallback;
    return {
      stars: SCENES.map((_, i) => Math.min(3, Math.max(0, parsed.stars[i] | 0))),
      unlocked: Math.min(SCENES.length, Math.max(1, parsed.unlocked | 0 || 1)),
    };
  } catch {
    return fallback;
  }
}

function saveAlbum() {
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(album));
  } catch {
    // Private windows may refuse storage; the album then lasts this visit.
  }
}

function announce(message) {
  status.textContent = message;
}

// -- hunt setup

function renderPanel(scene, lyingIds) {
  const off = document.createElement('canvas');
  off.width = SCENE_W;
  off.height = SCENE_H;
  scene.paint(off.getContext('2d'), lyingIds);
  return off;
}

function startHunt(sceneIndex, preset = null) {
  const scene = SCENES[sceneIndex];
  const difficulty = DIFFICULTIES[difficultyIndex];
  const active = scene.diffs.slice(0, difficulty.diffLimit);
  const lying = new Set(active.map((d) => d.id));
  hunt = {
    sceneIndex,
    scene,
    difficulty,
    active,
    panels: [renderPanel(scene, new Set()), renderPanel(scene, lying)],
    found: new Set(preset?.found ?? []),
    foundAt: new Map(),
    focus: preset?.focus ?? 100,
    streak: preset?.streak ?? 0,
    score: preset?.score ?? 0,
    clicks: preset?.clicks ?? 0,
    wrongClicks: preset?.wrongClicks ?? 0,
    hintsUsed: preset?.hintsUsed ?? 0,
    secondsLeft: preset?.secondsLeft ?? difficulty.seconds,
    elapsed: preset?.elapsed ?? 0,
    hint: preset?.hint ?? null,
    floaters: [],
    ripples: [],
    frozen: Boolean(preset?.frozen),
  };
  screen = 'hunt';
  announce(`${scene.title}. ${active.length} perbedaan bersembunyi.`);
}

function multiplier() {
  return Math.min(5, 1 + Math.floor(hunt.streak / 2));
}

function remaining() {
  return hunt.active.length - hunt.found.size;
}

// -- actions

function markAt(panelIndex, sx, sy) {
  if (screen !== 'hunt' || hunt.frozen) return;
  hunt.clicks += 1;
  const scale = hunt.difficulty.clickScale;
  let best = null;
  let bestDist = Infinity;
  for (const diff of hunt.active) {
    if (hunt.found.has(diff.id)) continue;
    const dist = Math.hypot(diff.x - sx, diff.y - sy);
    if (dist < diff.r * scale && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  const now = performance.now();
  if (best) {
    hunt.found.add(best.id);
    hunt.foundAt.set(best.id, now);
    hunt.streak += 1;
    const gained = 100 * multiplier();
    hunt.score += gained;
    hunt.focus = Math.min(100, hunt.focus + 6);
    hunt.floaters.push({
      x: PANEL_X[panelIndex] + best.x,
      y: PANEL_Y + best.y - 30,
      text: `+${gained}`,
      born: now,
    });
    if (hunt.hint && hunt.hint.id === best.id) hunt.hint = null;
    audio.found(multiplier());
    announce(`${best.label}. Sisa ${remaining()}.`);
    if (remaining() === 0) finishHunt();
  } else {
    hunt.wrongClicks += 1;
    hunt.streak = 0;
    hunt.focus = Math.max(0, hunt.focus - hunt.difficulty.wrongCost);
    shakeUntil = now + 320;
    hunt.ripples.push({ x: PANEL_X[panelIndex] + sx, y: PANEL_Y + sy, born: now });
    audio.wrong();
    announce('Bukan di situ. FOCUS berkurang.');
  }
}

function useHint() {
  if (screen !== 'hunt' || hunt.frozen || hunt.hint) return;
  if (hunt.focus < 20) {
    announce('FOCUS belum cukup untuk petunjuk.');
    return;
  }
  const unfound = hunt.active.filter((d) => !hunt.found.has(d.id));
  if (unfound.length === 0) return;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  hunt.focus -= 20;
  hunt.hintsUsed += 1;
  hunt.hint = { id: target.id, x: target.x, y: target.y, born: performance.now() };
  audio.hint();
  announce('Petunjuk: cincin menyempit ke satu perbedaan.');
}

function finishHunt() {
  const accuracy = hunt.clicks ? (hunt.clicks - hunt.wrongClicks) / hunt.clicks : 1;
  let stars = 1;
  if (accuracy >= 0.7) stars = 2;
  if (accuracy >= 0.85 && hunt.hintsUsed <= 2) stars = 3;
  hunt.result = { stars, accuracy };
  const idx = hunt.sceneIndex;
  album.stars[idx] = Math.max(album.stars[idx], stars);
  album.unlocked = Math.max(album.unlocked, Math.min(SCENES.length, idx + 2));
  saveAlbum();
  screen = 'clear';
  audio.clear();
  announce(`Selesai! ${stars} bintang.`);
}

function update(dt) {
  if (screen !== 'hunt' || !hunt || hunt.frozen) return;
  hunt.elapsed += dt;
  hunt.focus = Math.min(100, hunt.focus + dt * 1.6);
  if (hunt.difficulty.seconds > 0) {
    hunt.secondsLeft -= dt;
    if (hunt.secondsLeft <= 0) {
      hunt.secondsLeft = 0;
      screen = 'timeup';
      audio.timeUp();
      announce('Waktu habis. Peronnya masih berbohong.');
    }
  }
  if (hunt.hint && performance.now() - hunt.hint.born > 2600) hunt.hint = null;
  audio.ambience(dt);
}

// -- drawing

function fitCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  const scale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  g.setTransform(scale, 0, 0, scale,
    (canvas.width - VIEW_W * scale) / 2, (canvas.height - VIEW_H * scale) / 2);
}

function toView(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / VIEW_W, rect.height / VIEW_H);
  return {
    x: (clientX - rect.left - (rect.width - VIEW_W * scale) / 2) / scale,
    y: (clientY - rect.top - (rect.height - VIEW_H * scale) / 2) / scale,
  };
}

function backdrop() {
  const grad = g.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#06303c');
  grad.addColorStop(0.6, '#04222b');
  grad.addColorStop(1, '#03181f');
  g.fillStyle = grad;
  g.fillRect(-400, -400, VIEW_W + 800, VIEW_H + 800);
  g.fillStyle = 'rgba(255,220,170,0.05)';
  for (let x = 24; x < VIEW_W; x += 48) {
    for (let y = 20; y < VIEW_H; y += 48) circle(g, x, y, 2);
  }
}

function drawButton(x, y, w, h, label, action, style = {}) {
  const fill = style.fill ?? '#0f5b63';
  const text = style.text ?? '#fdf3d8';
  const hover = pointer.x >= x && pointer.x <= x + w && pointer.y >= y && pointer.y <= y + h;
  shadowlessRound(x, y + 4, w, h, h / 2, 'rgba(0,0,0,0.35)');
  shadowlessRound(x, y, w, h, h / 2, hover ? lighten(fill) : fill);
  g.fillStyle = text;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `800 ${style.font ?? 19}px Georgia, serif`;
  g.fillText(label, x + w / 2, y + h / 2 + 1);
  buttons.push({ x, y, w, h, action });
}

function shadowlessRound(x, y, w, h, r, color) {
  g.fillStyle = color;
  rr(g, x, y, w, h, r);
  g.fill();
}

function lighten(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + 26);
  const gg = Math.min(255, ((n >> 8) & 255) + 26);
  const b = Math.min(255, (n & 255) + 26);
  return `rgb(${r},${gg},${b})`;
}

function drawHunt(now) {
  backdrop();
  const shake = now < shakeUntil ? Math.sin(now / 18) * 5 : 0;
  drawHeader(now);
  drawTimerBar(now);
  for (let i = 0; i < 2; i++) drawPanel(i, shake, now);
  drawHint(now);
  drawMarkers(now);
  drawRipples(now);
  drawLens();
  drawFloaters(now);
}

function drawHeader(now) {
  // Title block, left.
  g.textAlign = 'left';
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#fdf3d8';
  g.font = '800 43px Georgia, serif';
  g.fillText('STASIUN KECIL', 36, 58);
  g.fillStyle = '#ff9a3c';
  g.font = 'italic 700 23px Georgia, serif';
  g.fillText('Satu peron berbohong!', 38, 92);
  g.fillStyle = 'rgba(253,243,216,0.75)';
  g.font = '600 16.5px Georgia, serif';
  g.fillText(`${hunt.scene.title} — ${hunt.scene.subtitle}`, 38, 116);

  // Remaining counter, centre: the number the whole hunt orbits.
  const left = remaining();
  g.textAlign = 'center';
  g.fillStyle = '#ff9a3c';
  g.font = '800 68px Georgia, serif';
  g.fillText(String(left), 612, 76);
  g.fillStyle = '#fdf3d8';
  g.font = '800 25px Georgia, serif';
  g.fillText('LEFT', 676, 74);
  // Found dots under the counter.
  const total = hunt.active.length;
  const dotGap = Math.min(22, 210 / total);
  const dotsX = 640 - ((total - 1) * dotGap) / 2;
  for (let i = 0; i < total; i++) {
    const foundDot = i < hunt.found.size;
    g.fillStyle = foundDot ? '#37d67a' : 'rgba(253,243,216,0.28)';
    circle(g, dotsX + i * dotGap, 102, 6.5);
    if (foundDot) {
      g.fillStyle = '#06303c';
      circle(g, dotsX + i * dotGap, 102, 2.6);
    }
  }

  // FOCUS meter, streak and score, right.
  g.textAlign = 'left';
  g.fillStyle = '#fdf3d8';
  g.font = '800 16px Georgia, serif';
  g.fillText('FOCUS', 768, 42);
  shadowlessRound(768, 50, 240, 20, 10, 'rgba(253,243,216,0.16)');
  const focusW = Math.max(0, Math.min(1, hunt.focus / 100)) * 240;
  if (focusW > 4) {
    const focusGrad = g.createLinearGradient(768, 0, 1020, 0);
    focusGrad.addColorStop(0, '#37d67a');
    focusGrad.addColorStop(1, '#a8e063');
    shadowlessRound(768, 50, focusW, 20, 10, focusGrad);
  }
  g.fillStyle = 'rgba(253,243,216,0.8)';
  g.font = '600 14.5px Georgia, serif';
  g.fillText('klik salah & petunjuk menguras FOCUS', 768, 90);

  const mult = multiplier();
  shadowlessRound(1028, 28, 138, 46, 23, mult > 1 ? '#ff7a2e' : 'rgba(253,243,216,0.16)');
  g.fillStyle = mult > 1 ? '#2a1408' : 'rgba(253,243,216,0.85)';
  g.textAlign = 'center';
  g.font = '800 22px Georgia, serif';
  g.fillText(`×${mult} STREAK`, 1097, 59);
  g.fillStyle = '#fdf3d8';
  g.font = '800 21px Georgia, serif';
  g.fillText(`SKOR ${hunt.score}`, 1103, 102);

  drawButton(1178, 28, 76, 46, 'HINT', useHint, { fill: '#c73e5a', font: 19 });
  drawButton(1178, 82, 76, 34, 'ALBUM', () => { screen = 'album'; }, { fill: '#0f5b63', font: 15 });
  void now;
}

function drawTimerBar(now) {
  const x = 28;
  const w = VIEW_W - 56;
  shadowlessRound(x, 126, w, 14, 7, 'rgba(253,243,216,0.14)');
  if (hunt.difficulty.seconds === 0) {
    shadowlessRound(x, 126, w, 14, 7, '#0f8a8e');
    g.fillStyle = '#fdf3d8';
    g.textAlign = 'center';
    g.font = '700 12px Georgia, serif';
    g.fillText('MODE SANTAI — tanpa jam', VIEW_W / 2, 137);
    return;
  }
  const frac = Math.max(0, hunt.secondsLeft / hunt.difficulty.seconds);
  const urgent = hunt.secondsLeft < 25;
  const color = frac > 0.45 ? '#37d67a' : frac > 0.2 ? '#f2b33d' : '#ff5a3c';
  if (frac > 0.005) {
    const pulse = urgent ? 0.75 + 0.25 * Math.sin(now / 130) : 1;
    g.globalAlpha = pulse;
    shadowlessRound(x, 126, w * frac, 14, 7, color);
    g.globalAlpha = 1;
  }
  const mins = Math.floor(hunt.secondsLeft / 60);
  const secs = Math.floor(hunt.secondsLeft % 60);
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'right';
  g.font = '800 15px Georgia, serif';
  g.fillText(`${mins}:${String(secs).padStart(2, '0')}`, x + w - 8, 137.5);
}

function drawPanel(index, shake, now) {
  const x = PANEL_X[index] + shake;
  const y = PANEL_Y;
  // Frame shadow and cream border.
  shadowlessRound(x - 4, y + 6, SCENE_W + 8, SCENE_H + 8, 20, 'rgba(0,0,0,0.45)');
  shadowlessRound(x - 5, y - 5, SCENE_W + 10, SCENE_H + 10, 20, '#fdf3d8');
  g.save();
  rr(g, x, y, SCENE_W, SCENE_H, 15);
  g.clip();
  g.drawImage(hunt.panels[index], x, y);
  // Gentle vignette so the panel edges feel printed, not pasted.
  const vig = g.createRadialGradient(x + 300, y + 310, 260, x + 300, y + 310, 470);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(2,20,24,0.20)');
  g.fillStyle = vig;
  g.fillRect(x, y, SCENE_W, SCENE_H);
  g.restore();
  // A / B tag overlapping the top border.
  g.fillStyle = index === 0 ? '#0f8a8e' : '#c73e5a';
  circle(g, x + 34, y - 4, 21);
  g.strokeStyle = '#fdf3d8';
  g.lineWidth = 3.5;
  g.beginPath();
  g.arc(x + 34, y - 4, 21, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 21px Georgia, serif';
  g.fillText(index === 0 ? 'A' : 'B', x + 34, y - 3);
  void now;
}

function drawMarkers(now) {
  for (const diff of hunt.active) {
    if (!hunt.found.has(diff.id)) continue;
    const born = hunt.foundAt.get(diff.id) ?? 0;
    const age = Math.min(1, (now - born) / 420);
    const bloom = 1 + Math.sin(age * Math.PI) * 0.45;
    const r = 30 * bloom;
    for (let i = 0; i < 2; i++) {
      const x = PANEL_X[i] + diff.x;
      const y = PANEL_Y + diff.y;
      g.strokeStyle = 'rgba(6,48,60,0.55)';
      g.lineWidth = 9;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = '#ff7a2e';
      g.lineWidth = 5.5;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.stroke();
      g.strokeStyle = '#fdf3d8';
      g.lineWidth = 2.2;
      g.beginPath();
      g.arc(x, y, r - 5, 0, Math.PI * 2);
      g.stroke();
      g.fillStyle = '#37d67a';
      circle(g, x + r * 0.72, y - r * 0.72, 10);
      g.strokeStyle = '#fdf3d8';
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(x + r * 0.72 - 4.5, y - r * 0.72);
      g.lineTo(x + r * 0.72 - 1.2, y - r * 0.72 + 3.6);
      g.lineTo(x + r * 0.72 + 5, y - r * 0.72 - 3.8);
      g.stroke();
    }
  }
}

function drawHint(now) {
  if (!hunt.hint) return;
  const age = (now - hunt.hint.born) / 1000;
  // Three shrinking stages: wide, closer, pinpoint.
  const stages = [168, 104, 56];
  const stage = Math.min(2, Math.floor(age / 0.85));
  const within = Math.min(1, (age - stage * 0.85) / 0.85);
  const from = stage === 0 ? 210 : stages[stage - 1];
  const r = from + (stages[stage] - from) * (1 - (1 - within) * (1 - within));
  for (let i = 0; i < 2; i++) {
    const x = PANEL_X[i] + hunt.hint.x;
    const y = PANEL_Y + hunt.hint.y;
    g.strokeStyle = 'rgba(255,209,102,0.95)';
    g.lineWidth = 5;
    g.setLineDash([16, 11]);
    g.lineDashOffset = -now / 28;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
    g.strokeStyle = 'rgba(6,48,60,0.5)';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(x, y, r + 5, 0, Math.PI * 2);
    g.stroke();
  }
}

function drawRipples(now) {
  hunt.ripples = hunt.ripples.filter((r) => now - r.born < 520);
  for (const ripple of hunt.ripples) {
    const t = (now - ripple.born) / 520;
    g.strokeStyle = `rgba(255,90,60,${1 - t})`;
    g.lineWidth = 4.5;
    g.beginPath();
    g.arc(ripple.x, ripple.y, 12 + t * 34, 0, Math.PI * 2);
    g.stroke();
    const s = 11;
    line(g, ripple.x - s, ripple.y - s, ripple.x + s, ripple.y + s, 5, `rgba(255,90,60,${1 - t * 0.6})`);
    line(g, ripple.x + s, ripple.y - s, ripple.x - s, ripple.y + s, 5, `rgba(255,90,60,${1 - t * 0.6})`);
  }
}

function drawLens() {
  const { x, y } = pointer;
  if (x < -40 || y < -40 || x > VIEW_W + 40 || y > VIEW_H + 40) return;
  // Which panel is under the lens centre?
  let panel = -1;
  for (let i = 0; i < 2; i++) {
    if (x >= PANEL_X[i] && x <= PANEL_X[i] + SCENE_W && y >= PANEL_Y && y <= PANEL_Y + SCENE_H) panel = i;
  }
  // Handle first, under the rim.
  const hx = x + LENS_R * 0.68;
  const hy = y + LENS_R * 0.68;
  line(g, hx, hy, hx + 58, hy + 58, 21, '#5f3d22');
  line(g, hx, hy, hx + 58, hy + 58, 13, '#8a5a33');
  g.fillStyle = '#b98a4e';
  circle(g, hx + 62, hy + 62, 12);
  // Glass: magnified scene, or a soft tint when between panels.
  g.save();
  g.beginPath();
  g.arc(x, y, LENS_R - 7, 0, Math.PI * 2);
  g.clip();
  if (panel >= 0) {
    const zoom = 2.05;
    const sx = x - PANEL_X[panel];
    const sy = y - PANEL_Y;
    const srcR = (LENS_R - 7) / zoom;
    g.drawImage(
      hunt.panels[panel],
      sx - srcR, sy - srcR, srcR * 2, srcR * 2,
      x - (LENS_R - 7), y - (LENS_R - 7), (LENS_R - 7) * 2, (LENS_R - 7) * 2,
    );
    // Markers inside the lens stay marked, magnified.
    for (const diff of hunt.active) {
      if (!hunt.found.has(diff.id)) continue;
      const mx = x + (diff.x - sx) * zoom;
      const my = y + (diff.y - sy) * zoom;
      if (Math.hypot(mx - x, my - y) < LENS_R + 40) {
        ring(g, mx, my, 30 * zoom * 0.62, 6, '#ff7a2e');
      }
    }
  } else {
    g.fillStyle = 'rgba(160,220,225,0.35)';
    g.fillRect(x - LENS_R, y - LENS_R, LENS_R * 2, LENS_R * 2);
  }
  // Glass sheen.
  g.fillStyle = 'rgba(255,255,255,0.20)';
  g.beginPath();
  g.ellipse(x - LENS_R * 0.36, y - LENS_R * 0.44, LENS_R * 0.42, LENS_R * 0.2, -0.65, 0, Math.PI * 2);
  g.fill();
  g.restore();
  // Brass rim with a bright edge.
  ring(g, x, y, LENS_R - 3.5, 11, '#8a5a33');
  ring(g, x, y, LENS_R - 3.5, 6, '#d9a84e');
  g.strokeStyle = 'rgba(255,246,220,0.9)';
  g.lineWidth = 3;
  g.beginPath();
  g.arc(x, y, LENS_R - 1, Math.PI * 1.05, Math.PI * 1.55);
  g.stroke();
  // Centre dot: exactly where a click will land.
  g.fillStyle = 'rgba(255,122,46,0.95)';
  circle(g, x, y, 4.2);
  ring(g, x, y, 9, 2.2, 'rgba(253,243,216,0.9)');
}

function drawFloaters(now) {
  hunt.floaters = hunt.floaters.filter((f) => now - f.born < 1100);
  g.textAlign = 'center';
  g.font = '800 30px Georgia, serif';
  for (const floater of hunt.floaters) {
    const t = (now - floater.born) / 1100;
    g.globalAlpha = 1 - t * t;
    g.fillStyle = '#06303c';
    g.fillText(floater.text, floater.x + 2, floater.y - t * 56 + 2);
    g.fillStyle = '#ffd166';
    g.fillText(floater.text, floater.x, floater.y - t * 56);
    g.globalAlpha = 1;
  }
}

// -- album

const thumbCache = new Map();
function sceneThumb(index) {
  if (!thumbCache.has(index)) {
    thumbCache.set(index, renderPanel(SCENES[index], new Set()));
  }
  return thumbCache.get(index);
}

function starRow(x, y, earned, size = 15) {
  for (let i = 0; i < 3; i++) {
    star(x + (i - 1) * size * 2.15, y, size, i < earned ? '#ffd166' : 'rgba(253,243,216,0.25)');
  }
}

function star(x, y, r, color) {
  g.fillStyle = color;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.48 : r;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py);
    else g.lineTo(px, py);
  }
  g.closePath();
  g.fill();
}

function drawAlbum(now) {
  backdrop();
  g.textAlign = 'center';
  g.fillStyle = '#fdf3d8';
  g.font = '800 52px Georgia, serif';
  g.fillText('STASIUN KECIL', VIEW_W / 2, 72);
  g.fillStyle = '#ff9a3c';
  g.font = 'italic 700 26px Georgia, serif';
  g.fillText('Satu peron berbohong! Album perburuanmu:', VIEW_W / 2, 110);

  // Difficulty pills.
  DIFFICULTIES.forEach((diff, i) => {
    const x = VIEW_W / 2 - 252 + i * 172;
    const active = i === difficultyIndex;
    drawButton(x, 128, 156, 42, diff.label.toUpperCase(), () => {
      difficultyIndex = i;
      audio.tap();
    }, { fill: active ? '#ff7a2e' : '#0f5b63', text: active ? '#2a1408' : '#fdf3d8', font: 18 });
  });
  g.fillStyle = 'rgba(253,243,216,0.75)';
  g.font = '600 15.5px Georgia, serif';
  const diff = DIFFICULTIES[difficultyIndex];
  g.fillText(
    diff.seconds === 0
      ? 'Santai: 8 perbedaan, tanpa jam, klik lebih longgar.'
      : `${diff.label}: semua perbedaan, ${Math.floor(diff.seconds / 60)} menit, klik ${diff.id === 'ramai' ? 'lebih ketat' : 'normal'}.`,
    VIEW_W / 2, 196,
  );

  const cardW = 284;
  const cardH = 238;
  const gapX = 24;
  const gapY = 22;
  const startX = (VIEW_W - (cardW * 4 + gapX * 3)) / 2;
  const startY = 216;
  SCENES.forEach((scene, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    const locked = i >= album.unlocked;
    const hover = !locked && pointer.x >= x && pointer.x <= x + cardW && pointer.y >= y && pointer.y <= y + cardH;
    shadowlessRound(x, y + 6, cardW, cardH, 18, 'rgba(0,0,0,0.45)');
    shadowlessRound(x, y, cardW, cardH, 18, hover ? '#fdf3d8' : '#e9dcbc');
    g.save();
    rr(g, x + 8, y + 8, cardW - 16, 150, 12);
    g.clip();
    g.drawImage(sceneThumb(i), 0, 110, SCENE_W, 336, x + 8, y + 8, cardW - 16, 150);
    if (locked) {
      g.fillStyle = 'rgba(4,26,34,0.72)';
      g.fillRect(x + 8, y + 8, cardW - 16, 150);
    }
    g.restore();
    if (locked) {
      // Padlock.
      const lx = x + cardW / 2;
      const ly = y + 84;
      g.strokeStyle = '#fdf3d8';
      g.lineWidth = 7;
      g.beginPath();
      g.arc(lx, ly - 14, 17, Math.PI, 0);
      g.stroke();
      shadowlessRound(lx - 26, ly - 14, 52, 42, 9, '#f2b33d');
      g.fillStyle = '#5f3d22';
      circle(g, lx, ly + 4, 7);
      fillRR(g, lx - 3.5, ly + 4, 7, 14, 3, '#5f3d22');
    }
    g.fillStyle = '#06303c';
    g.textAlign = 'center';
    g.font = '800 23px Georgia, serif';
    g.fillText(scene.title, x + cardW / 2, y + 190);
    starRow(x + cardW / 2, y + 216, album.stars[i], 13);
    if (!locked) {
      buttons.push({ x, y, w: cardW, h: cardH, action: () => { audio.unlock(); startHunt(i); } });
    }
  });

  g.fillStyle = 'rgba(253,243,216,0.8)';
  g.font = '600 16.5px Georgia, serif';
  g.fillText('Klik gambar untuk berburu • Lensa mengikuti mouse • Panah + Enter juga bisa • H = petunjuk', VIEW_W / 2, 762);
  void now;
}

// -- clear / timeup

function drawEndCard(now, cleared) {
  drawHunt(now);
  g.fillStyle = 'rgba(3,20,26,0.62)';
  g.fillRect(0, 0, VIEW_W, VIEW_H);
  if (cleared) confetti(now);
  const w = 560;
  const h = 440;
  const x = (VIEW_W - w) / 2;
  const y = (VIEW_H - h) / 2;
  shadowlessRound(x, y + 10, w, h, 28, 'rgba(0,0,0,0.5)');
  shadowlessRound(x, y, w, h, 28, '#fdf3d8');
  g.strokeStyle = '#ff9a3c';
  g.lineWidth = 5;
  rr(g, x + 10, y + 10, w - 20, h - 20, 22);
  g.stroke();
  g.textAlign = 'center';
  g.fillStyle = '#06303c';
  g.font = '800 44px Georgia, serif';
  g.fillText(cleared ? 'PERONNYA NGAKU!' : 'KERETA BERANGKAT…', VIEW_W / 2, y + 78);
  g.fillStyle = '#7a4a2e';
  g.font = 'italic 700 21px Georgia, serif';
  g.fillText(
    cleared ? `Semua kebohongan ${hunt.scene.title} ketahuan.` : `${remaining()} perbedaan masih bersembunyi di ${hunt.scene.title}.`,
    VIEW_W / 2, y + 114,
  );
  if (cleared) starRow(VIEW_W / 2, y + 176, hunt.result?.stars ?? 3, 34);
  const mins = Math.floor(hunt.elapsed / 60);
  const secs = Math.floor(hunt.elapsed % 60);
  const accuracy = hunt.clicks ? Math.round(((hunt.clicks - hunt.wrongClicks) / hunt.clicks) * 100) : 100;
  const stats = [
    ['WAKTU', `${mins}:${String(secs).padStart(2, '0')}`],
    ['AKURASI', `${accuracy}%`],
    ['SKOR', String(hunt.score)],
  ];
  stats.forEach(([label, value], i) => {
    const sx = VIEW_W / 2 + (i - 1) * 168;
    g.fillStyle = '#7a4a2e';
    g.font = '800 16px Georgia, serif';
    g.fillText(label, sx, y + 244);
    g.fillStyle = '#06303c';
    g.font = '800 38px Georgia, serif';
    g.fillText(value, sx, y + 288);
  });
  const nextIndex = hunt.sceneIndex + 1;
  if (cleared && nextIndex < SCENES.length) {
    drawButton(VIEW_W / 2 - 252, y + 330, 240, 58, 'BERIKUTNYA →', () => startHunt(nextIndex), { fill: '#ff7a2e', text: '#2a1408', font: 21 });
  } else {
    drawButton(VIEW_W / 2 - 252, y + 330, 240, 58, cleared ? 'MAIN LAGI' : 'COBA LAGI', () => startHunt(hunt.sceneIndex), { fill: '#ff7a2e', text: '#2a1408', font: 21 });
  }
  drawButton(VIEW_W / 2 + 12, y + 330, 240, 58, 'ALBUM', () => { screen = 'album'; }, { fill: '#0f5b63', font: 21 });
}

function confetti(now) {
  const colors = ['#ff7a2e', '#ffd166', '#37d67a', '#e87ab0', '#7fe0d4', '#fdf3d8'];
  for (let i = 0; i < 90; i++) {
    const seed = i * 137.5;
    const x = (seed * 7.3) % VIEW_W;
    const speed = 46 + (seed % 60);
    const y = ((seed * 3.1 + now / 1000 * speed) % (VIEW_H + 40)) - 20;
    const sway = Math.sin(now / 420 + seed) * 16;
    g.save();
    g.translate(x + sway, y);
    g.rotate(now / 300 + seed);
    g.fillStyle = colors[i % colors.length];
    g.fillRect(-6, -3.5, 12, 7);
    g.restore();
  }
}

// -- input

canvas.addEventListener('pointermove', (event) => {
  const pos = toView(event.clientX, event.clientY);
  pointer.x = pos.x;
  pointer.y = pos.y;
  pointer.seen = true;
});

canvas.addEventListener('pointerdown', (event) => {
  audio.unlock();
  const pos = toView(event.clientX, event.clientY);
  pointer.x = pos.x;
  pointer.y = pos.y;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= b.y && pos.y <= b.y + b.h) {
      b.action();
      return;
    }
  }
  if (screen === 'hunt') {
    for (let i = 0; i < 2; i++) {
      if (pos.x >= PANEL_X[i] && pos.x <= PANEL_X[i] + SCENE_W && pos.y >= PANEL_Y && pos.y <= PANEL_Y + SCENE_H) {
        markAt(i, pos.x - PANEL_X[i], pos.y - PANEL_Y);
        return;
      }
    }
  }
});

window.addEventListener('keydown', (event) => {
  audio.unlock();
  const step = event.shiftKey ? 52 : 19;
  if (event.key === 'ArrowLeft') pointer.x = Math.max(20, pointer.x - step);
  else if (event.key === 'ArrowRight') pointer.x = Math.min(VIEW_W - 20, pointer.x + step);
  else if (event.key === 'ArrowUp') pointer.y = Math.max(20, pointer.y - step);
  else if (event.key === 'ArrowDown') pointer.y = Math.min(VIEW_H - 20, pointer.y + step);
  else if ((event.key === 'Enter' || event.key === ' ') && screen === 'hunt') {
    event.preventDefault();
    for (let i = 0; i < 2; i++) {
      if (pointer.x >= PANEL_X[i] && pointer.x <= PANEL_X[i] + SCENE_W && pointer.y >= PANEL_Y && pointer.y <= PANEL_Y + SCENE_H) {
        markAt(i, pointer.x - PANEL_X[i], pointer.y - PANEL_Y);
        break;
      }
    }
  } else if (event.key === 'h' || event.key === 'H') useHint();
  else if (event.key === 'Escape') screen = 'album';
  else if (screen === 'album' && event.key >= '1' && event.key <= '8') {
    const index = Number(event.key) - 1;
    if (index < album.unlocked) startHunt(index);
  } else if (screen === 'album' && (event.key === 'd' || event.key === 'D')) {
    difficultyIndex = (difficultyIndex + 1) % DIFFICULTIES.length;
  }
});

window.addEventListener('resize', fitCanvas);

// -- shot mode

function stageShot(name) {
  if (name === 'cover') {
    startHunt(0, {
      frozen: true,
      found: ['clock-hands', 'bird-count', 'lamp-lit', 'signal-light', 'hat-color', 'cat-window', 'newspaper', 'suitcase-missing'],
      focus: 72,
      streak: 5,
      score: 2450,
      clicks: 9,
      wrongClicks: 1,
      secondsLeft: 149,
      elapsed: 91,
    });
    pointer = { x: PANEL_X[1] + 398, y: PANEL_Y + 362, seen: true };
  } else if (name === 'hint') {
    startHunt(1, {
      frozen: true,
      found: ['gull-count', 'flag-color', 'buoy-color', 'rope-coil'],
      focus: 58,
      streak: 3,
      score: 1150,
      clicks: 6,
      wrongClicks: 2,
      hintsUsed: 1,
      secondsLeft: 172,
      elapsed: 68,
      hint: { id: 'sail-stripe', x: 330, y: 252, born: 100000 - 1180 },
    });
    pointer = { x: PANEL_X[0] + 150, y: PANEL_Y + 500, seen: true };
  } else if (name === 'album') {
    album.stars = [3, 2, 3, 2, 1, 0, 0, 0];
    album.unlocked = 6;
    screen = 'album';
    pointer = { x: -100, y: -100, seen: false };
  } else if (name === 'clear') {
    startHunt(0, {
      frozen: true,
      found: SCENES[0].diffs.map((d) => d.id),
      focus: 84,
      streak: 9,
      score: 3850,
      clicks: 13,
      wrongClicks: 1,
      hintsUsed: 1,
      secondsLeft: 133,
      elapsed: 107,
    });
    hunt.result = { stars: 3, accuracy: 0.92 };
    screen = 'clear';
    pointer = { x: -100, y: -100, seen: false };
  }
}

function draw(now) {
  buttons = [];
  if (screen === 'album') drawAlbum(now);
  else if (screen === 'hunt') drawHunt(now);
  else drawEndCard(now, screen === 'clear');
}

fitCanvas();
if (shot) {
  stageShot(shot);
  let painted = 0;
  const paint = () => {
    fitCanvas();
    draw(100000);
    painted += 1;
    if (painted < 3) requestAnimationFrame(paint);
    else window.__shotReady = true;
  };
  requestAnimationFrame(paint);
} else {
  announce('Stasiun Kecil. Pilih gambar dari album untuk berburu perbedaan.');
  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;
    update(dt);
    draw(now);
  };
  requestAnimationFrame(frame);
}
