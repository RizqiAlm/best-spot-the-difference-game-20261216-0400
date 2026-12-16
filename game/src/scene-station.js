// scene-station.js — "Stasiun Kecil", the hero scene: deep teal dawn, a
// cream train filling the panel, and a giant clock a third of the panel
// wide. One platform is lying about twelve fair-but-quiet details.

import {
  SCENE_W, SCENE_H, sky, sunDisc, circle, ring, ellipse, rr, fillRR, line,
  shadow, cloud, perchedBird, person, passenger, cat, suitcase, potPlant,
  hangingLamp, bench, bicycle,
} from './paint-kit.js';

export const stationScene = {
  id: 'stasiun-kecil',
  title: 'Stasiun Kecil',
  subtitle: 'Kereta fajar sudah menunggu',
  elements: [
    'langit fajar teal', 'matahari rendah', 'atap kanopi', 'tiang peron',
    'jam stasiun raksasa', 'jarum jam', 'kabel listrik', 'burung di kabel',
    'papan keberangkatan', 'lampu gantung', 'lampu sinyal',
    'badan kereta krem', 'atap kereta', 'garis teal kereta',
    'garis oranye kereta', 'jendela penumpang', 'jendela kucing',
    'jendela tirai', 'jendela rak bagasi', 'penumpang bertopi',
    'penumpang berkerudung', 'kucing jendela', 'lampu depan kereta',
    'roda kereta', 'rel dan bantalan', 'lantai peron', 'bangku peron',
    'koran di bangku', 'koper cokelat', 'koper merah', 'gerobak kopi',
    'payung gerobak', 'penjual kopi', 'teko kopi', 'ibu menunggu',
    'anak melambai', 'pot bunga', 'sepeda sandar', 'papan nama stasiun',
    'awan pagi', 'bukit jauh',
  ],
  diffs: [
    { id: 'clock-hands', x: 300, y: 152, r: 78, kind: 'arah', label: 'Jarum jamnya beda' },
    { id: 'board-text', x: 104, y: 222, r: 62, kind: 'teks', label: 'Satu huruf papan keberangkatan' },
    { id: 'bird-count', x: 118, y: 84, r: 52, kind: 'jumlah', label: 'Burung di kabel kurang satu' },
    { id: 'lamp-lit', x: 64, y: 118, r: 48, kind: 'muncul', label: 'Lampu gantung padam' },
    { id: 'signal-light', x: 548, y: 252, r: 46, kind: 'warna', label: 'Lampu sinyal berganti warna' },
    { id: 'hat-color', x: 188, y: 366, r: 52, kind: 'warna', label: 'Topi penumpang berubah' },
    { id: 'cat-window', x: 292, y: 392, r: 52, kind: 'hilang', label: 'Kucing di jendela hilang' },
    { id: 'curtain-pattern', x: 398, y: 348, r: 52, kind: 'pola', label: 'Pola tirai jendela beda' },
    { id: 'newspaper', x: 108, y: 540, r: 50, kind: 'hilang', label: 'Koran di bangku hilang' },
    { id: 'suitcase-missing', x: 228, y: 576, r: 52, kind: 'hilang', label: 'Satu koper hilang' },
    { id: 'umbrella-color', x: 492, y: 486, r: 62, kind: 'warna', label: 'Payung gerobak berganti warna' },
    { id: 'flower-color', x: 40, y: 566, r: 46, kind: 'warna', label: 'Bunga pot berganti warna' },
  ],
  paint(g, lying) {
    sky(g, '#04222b', '#0a4250', '#155e5a', 470);
    sunDisc(g, 86, 300, 44);
    cloud(g, 452, 84, 0.85, 'rgba(255,226,190,0.85)', 'rgba(90,140,150,0.35)');
    cloud(g, 128, 150, 0.6, 'rgba(255,226,190,0.7)', 'rgba(90,140,150,0.3)');
    distantHills(g);
    train(g, lying);
    platform(g, lying);
    canopy(g);
    wireAndBirds(g, lying);
    departureBoard(g, lying);
    hangingLamp(g, 64, 118, 1.05, !lying.has('lamp-lit'));
    hangingLamp(g, 536, 118, 1.05, true);
    signalPost(g, lying);
    giantClock(g, lying);
    foreground(g, lying);
  },
};

function distantHills(g) {
  g.fillStyle = '#0d4a4a';
  g.beginPath();
  g.moveTo(0, 330);
  g.quadraticCurveTo(120, 262, 250, 318);
  g.quadraticCurveTo(390, 372, 600, 300);
  g.lineTo(600, 470);
  g.lineTo(0, 470);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,190,110,0.20)';
  g.beginPath();
  g.moveTo(0, 330);
  g.quadraticCurveTo(120, 262, 250, 318);
  g.lineTo(250, 330);
  g.quadraticCurveTo(120, 276, 0, 342);
  g.closePath();
  g.fill();
}

function canopy(g) {
  // Roof band across the top with a scalloped valance.
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, '#083038');
  grad.addColorStop(1, '#0f5b63');
  g.fillStyle = grad;
  g.fillRect(0, 0, SCENE_W, 46);
  g.fillStyle = '#0f5b63';
  for (let x = 0; x < SCENE_W; x += 40) {
    g.beginPath();
    g.arc(x + 20, 46, 20, 0, Math.PI);
    g.fill();
  }
  g.fillStyle = '#ff9a3c';
  g.fillRect(0, 42, SCENE_W, 5);
  // Station name board centred on the canopy, above the clock.
  fillRR(g, 196, 6, 208, 32, 8, '#fdf3d8');
  g.fillStyle = '#083038';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 21px Georgia, serif';
  g.fillText('STASIUN KECIL', 300, 23);
  // Side pillars.
  for (const x of [14, 572]) {
    fillRR(g, x, 46, 14, 470, 5, '#0a3d45');
    fillRR(g, x, 46, 5, 470, 2, 'rgba(255,230,190,0.25)');
    fillRR(g, x - 3, 500, 20, 16, 4, '#083038');
  }
}

function wireAndBirds(g, lying) {
  g.strokeStyle = 'rgba(4,26,32,0.85)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(0, 66);
  g.quadraticCurveTo(150, 96, 300, 72);
  g.quadraticCurveTo(450, 96, 600, 62);
  g.stroke();
  const leftBirds = lying.has('bird-count') ? 3 : 4;
  const spots = [[62, 78], [104, 86], [146, 88], [188, 84]];
  for (let i = 0; i < leftBirds; i++) perchedBird(g, spots[i][0], spots[i][1], 1.12);
  perchedBird(g, 428, 82, 1.12, '#5a2e2e', '#f4e3bb');
  perchedBird(g, 472, 88, 1.05);
  perchedBird(g, 514, 84, 1.12);
}

function departureBoard(g, lying) {
  fillRR(g, 26, 176, 156, 92, 10, '#fdf3d8');
  g.strokeStyle = '#b5502e';
  g.lineWidth = 4;
  rr(g, 26, 176, 156, 92, 10);
  g.stroke();
  fillRR(g, 26, 176, 156, 30, 10, '#b5502e');
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 17px Georgia, serif';
  g.fillText('BERANGKAT', 104, 192);
  g.fillStyle = '#083038';
  g.font = '700 13.5px Georgia, serif';
  g.fillText('05.40 SEMARANG', 104, 224);
  g.fillText(lying.has('board-text') ? '06.15 SOLO BALAPAM' : '06.15 SOLO BALAPAN', 104, 248);
  line(g, 58, 176, 58, 150, 4, '#0b3238');
  line(g, 150, 176, 150, 150, 4, '#0b3238');
}

function signalPost(g, lying) {
  fillRR(g, 543, 268, 10, 226, 4, '#22383e');
  fillRR(g, 526, 214, 44, 76, 12, '#12262c');
  g.strokeStyle = 'rgba(255,240,210,0.35)';
  g.lineWidth = 2.5;
  rr(g, 526, 214, 44, 76, 12);
  g.stroke();
  const topLit = lying.has('signal-light');
  signalLamp(g, 548, 236, topLit ? '#ff5a3c' : '#3a2a26', topLit);
  signalLamp(g, 548, 268, topLit ? '#2a3a2e' : '#37d67a', !topLit);
}

function signalLamp(g, x, y, color, lit) {
  if (lit) {
    const glow = g.createRadialGradient(x, y, 2, x, y, 34);
    glow.addColorStop(0, color === '#37d67a' ? 'rgba(80,255,150,0.55)' : 'rgba(255,110,70,0.55)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = glow;
    circle(g, x, y, 34);
  }
  g.fillStyle = color;
  circle(g, x, y, 13);
  g.fillStyle = 'rgba(255,255,255,0.75)';
  circle(g, x - 4, y - 4, 4);
}

function giantClock(g, lying) {
  const x = 300;
  const y = 152;
  const r = 92;
  // Hanger arms from the canopy.
  line(g, x - 52, 44, x - 30, y - r + 16, 9, '#0b3238');
  line(g, x + 52, 44, x + 30, y - r + 16, 9, '#0b3238');
  // Warm halo so the clock glows against the teal dawn.
  const halo = g.createRadialGradient(x, y, r * 0.6, x, y, r * 1.55);
  halo.addColorStop(0, 'rgba(255,190,100,0.34)');
  halo.addColorStop(1, 'rgba(255,190,100,0)');
  g.fillStyle = halo;
  circle(g, x, y, r * 1.55);
  // Case and face.
  g.fillStyle = '#b5502e';
  circle(g, x, y, r + 9);
  g.fillStyle = '#ff9a3c';
  circle(g, x, y, r + 3);
  const face = g.createRadialGradient(x - 26, y - 30, 10, x, y, r);
  face.addColorStop(0, '#fffaf0');
  face.addColorStop(1, '#f6e3ba');
  g.fillStyle = face;
  circle(g, x, y, r);
  ring(g, x, y, r - 7, 2.5, 'rgba(176,110,50,0.45)');
  // Hour ticks and numerals.
  g.fillStyle = '#083038';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 25px Georgia, serif';
  const numerals = ['12', '3', '6', '9'];
  const numeralPos = [[0, -66], [68, 0], [0, 68], [-68, 0]];
  numerals.forEach((n, i) => g.fillText(n, x + numeralPos[i][0], y + numeralPos[i][1]));
  for (let i = 0; i < 12; i++) {
    if (i % 3 === 0) continue;
    const a = (i / 12) * Math.PI * 2;
    line(g, x + Math.sin(a) * 74, y - Math.cos(a) * 74, x + Math.sin(a) * 83, y - Math.cos(a) * 83, 4, '#083038');
  }
  // Hands: 05:40 on the honest platform, 06:25 on the lying one.
  const lyingHands = lying.has('clock-hands');
  const hourAngle = ((lyingHands ? 6.42 : 5.67) / 12) * Math.PI * 2;
  const minuteAngle = ((lyingHands ? 25 : 40) / 60) * Math.PI * 2;
  hand(g, x, y, hourAngle, 46, 11, '#083038');
  hand(g, x, y, minuteAngle, 68, 8, '#b5502e');
  g.fillStyle = '#b5502e';
  circle(g, x, y, 10);
  g.fillStyle = '#fdf3d8';
  circle(g, x, y, 4.5);
  // Glass sheen.
  g.fillStyle = 'rgba(255,255,255,0.16)';
  g.beginPath();
  g.ellipse(x - 34, y - 42, 44, 22, -0.6, 0, Math.PI * 2);
  g.fill();
}

function hand(g, x, y, angle, length, width, color) {
  line(g, x - Math.sin(angle) * 12, y + Math.cos(angle) * 12,
    x + Math.sin(angle) * length, y - Math.cos(angle) * length, width, color);
}

function train(g, lying) {
  const top = 292;
  const bottom = 496;
  shadow(g, 300, bottom + 14, 310, 20);
  // Body: cream with a teal skirt and an orange signal stripe.
  const body = g.createLinearGradient(0, top, 0, bottom);
  body.addColorStop(0, '#fff6dd');
  body.addColorStop(0.55, '#f7e3b4');
  body.addColorStop(1, '#e8c98d');
  g.fillStyle = body;
  rr(g, -14, top, 628, bottom - top, 26);
  g.fill();
  g.save();
  rr(g, -14, top, 628, bottom - top, 26);
  g.clip();
  g.fillStyle = '#0f6b6e';
  g.fillRect(-14, 446, 628, 50);
  g.fillStyle = '#ff9a3c';
  g.fillRect(-14, 434, 628, 12);
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.fillRect(-14, top, 628, 16);
  g.restore();
  // Roof with vents.
  fillRR(g, -8, top - 22, 616, 30, 15, '#0a4a52');
  fillRR(g, -8, top - 22, 616, 10, 5, 'rgba(255,230,190,0.3)');
  for (const vx of [90, 230, 370, 500]) fillRR(g, vx, top - 17, 44, 12, 6, '#0d5b63');
  // Windows.
  trainWindow(g, 84, lying, 'scarf');
  trainWindow(g, 188, lying, 'cap');
  trainWindow(g, 292, lying, 'cat');
  trainWindow(g, 398, lying, 'curtain');
  trainWindow(g, 502, lying, 'luggage');
  // Door seams and handles between windows.
  for (const dx of [136, 240, 345, 450]) {
    line(g, dx, 318, dx, 446, 3, 'rgba(120,80,40,0.4)');
    fillRR(g, dx - 3, 396, 6, 22, 3, '#8a5a33');
  }
  // Headlamp on the nose (right end) with a dawn beam.
  const beam = g.createRadialGradient(584, 462, 4, 584, 462, 74);
  beam.addColorStop(0, 'rgba(255,224,150,0.8)');
  beam.addColorStop(1, 'rgba(255,224,150,0)');
  g.fillStyle = beam;
  circle(g, 584, 462, 74);
  g.fillStyle = '#083038';
  circle(g, 584, 462, 21);
  g.fillStyle = '#ffe9a8';
  circle(g, 584, 462, 15);
  g.fillStyle = '#fffdf4';
  circle(g, 579, 457, 5.5);
  // Wheels and bogies.
  for (const wx of [70, 150, 300, 380, 505, 565]) {
    g.fillStyle = '#12262c';
    circle(g, wx, 502, 21);
    g.fillStyle = '#33555e';
    circle(g, wx, 502, 11);
    g.fillStyle = '#9fc4c4';
    circle(g, wx, 502, 4);
  }
  fillRR(g, 40, 486, 150, 14, 6, '#1b343c');
  fillRR(g, 270, 486, 150, 14, 6, '#1b343c');
  fillRR(g, 475, 486, 130, 14, 6, '#1b343c');
}

function trainWindow(g, cx, lying, kind) {
  const x = cx - 42;
  const y = 322;
  const w = 84;
  const h = 104;
  fillRR(g, x - 5, y - 5, w + 10, h + 10, 14, '#0a4a52');
  const glass = g.createLinearGradient(x, y, x + w, y + h);
  glass.addColorStop(0, '#bfe6e2');
  glass.addColorStop(0.5, '#7fb8b4');
  glass.addColorStop(1, '#4d8a8c');
  g.fillStyle = glass;
  rr(g, x, y, w, h, 10);
  g.fill();
  g.save();
  rr(g, x, y, w, h, 10);
  g.clip();
  // Warm interior glow behind the passengers.
  const glow = g.createRadialGradient(cx, y + 44, 6, cx, y + 44, 66);
  glow.addColorStop(0, 'rgba(255,214,140,0.75)');
  glow.addColorStop(1, 'rgba(255,214,140,0)');
  g.fillStyle = glow;
  g.fillRect(x, y, w, h);
  if (kind === 'scarf') {
    passenger(g, cx, y + 52, 1.25, '#a9713f', '#c73e5a', 'scarf', '#f2b33d');
  } else if (kind === 'cap') {
    const hat = lying.has('hat-color') ? '#0f6b6e' : '#ff7a2e';
    passenger(g, cx, y + 52, 1.25, '#c98a5a', '#274156', 'cap', hat);
  } else if (kind === 'cat') {
    // Seat back, then the cat — or, on the lying platform, only a book.
    fillRR(g, cx - 30, y + 62, 60, 42, 10, '#7a3b4f');
    if (lying.has('cat-window')) {
      fillRR(g, cx - 17, y + 72, 34, 24, 3, '#fdf3d8');
      line(g, cx, y + 74, cx, y + 94, 2.5, '#b5502e');
      g.fillStyle = '#8a5a33';
      g.font = '700 11px Georgia, serif';
      g.textAlign = 'center';
      g.fillText('puisi', cx, y + 85);
    } else {
      cat(g, cx, y + 96, 1.35, '#2e2a33');
    }
  } else if (kind === 'curtain') {
    passenger(g, cx + 8, y + 56, 1.2, '#8a5a33', '#1d6b52', 'bun');
    curtain(g, x, y, w, lying.has('curtain-pattern'));
  } else if (kind === 'luggage') {
    fillRR(g, x + 8, y + 18, w - 16, 8, 3, '#5f3d22');
    suitcase(g, cx - 16, y + 66, 0.62, '#274156', '#16262e');
    fillRR(g, cx + 12, y + 34, 26, 32, 5, '#c73e5a');
    fillRR(g, cx + 12, y + 34, 26, 8, 4, 'rgba(255,240,210,0.35)');
    passenger(g, cx - 18, y + 78, 1.0, '#c98a5a', '#e8a13a', 'bun');
  }
  // Glass reflection streak.
  g.fillStyle = 'rgba(255,255,255,0.28)';
  g.beginPath();
  g.moveTo(x + 12, y + h);
  g.lineTo(x + 40, y);
  g.lineTo(x + 58, y);
  g.lineTo(x + 30, y + h);
  g.closePath();
  g.fill();
  g.restore();
  // Sill.
  fillRR(g, x - 7, y + h + 3, w + 14, 8, 4, '#0a4a52');
}

function curtain(g, x, y, w, dotted) {
  // Valance curtain across the top of the window: stripes or polka dots.
  g.fillStyle = '#c73e5a';
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + w, y);
  g.lineTo(x + w, y + 30);
  for (let i = 4; i >= 0; i--) {
    g.quadraticCurveTo(x + (i + 0.5) * (w / 5), y + 44, x + i * (w / 5), y + 30);
  }
  g.closePath();
  g.fill();
  if (dotted) {
    g.fillStyle = '#fdf3d8';
    for (let i = 0; i < 6; i++) {
      circle(g, x + 10 + i * 13, y + 12 + (i % 2) * 12, 3.6);
    }
  } else {
    g.fillStyle = 'rgba(253,243,216,0.85)';
    for (let i = 0; i < 5; i++) g.fillRect(x + 7 + i * 16, y, 6, 34);
  }
}

function platform(g, lying) {
  // Rails strip, then the platform slab.
  g.fillStyle = '#0a2e36';
  g.fillRect(0, 500, SCENE_W, 26);
  for (let x = 6; x < SCENE_W; x += 42) fillRR(g, x, 508, 26, 9, 3, '#4a3520');
  g.fillStyle = '#9fc4c4';
  g.fillRect(0, 504, SCENE_W, 4);
  const slab = g.createLinearGradient(0, 526, 0, SCENE_H);
  slab.addColorStop(0, '#17555c');
  slab.addColorStop(1, '#0a353d');
  g.fillStyle = slab;
  g.fillRect(0, 526, SCENE_W, SCENE_H - 526);
  g.fillStyle = '#f2b33d';
  g.fillRect(0, 526, SCENE_W, 7);
  g.fillStyle = 'rgba(4,26,32,0.5)';
  for (let x = 20; x < SCENE_W; x += 46) g.fillRect(x, 533, 22, 5);
  // Paving seams.
  g.strokeStyle = 'rgba(255,240,210,0.10)';
  g.lineWidth = 2;
  for (let x = 60; x < SCENE_W; x += 90) line(g, x, 540, x - 14, SCENE_H, 2, 'rgba(255,240,210,0.10)');
  line(g, 0, 578, SCENE_W, 578, 2, 'rgba(255,240,210,0.08)');
}

function foreground(g, lying) {
  bicycle(g, 66, 612, 0.72, '#c73e5a', true);
  potPlant(g, 40, 612, 0.95, lying.has('flower-color') ? '#e87ab0' : '#ff7a2e', 4);
  bench(g, 150, 600, 0.92);
  if (!lying.has('newspaper')) {
    // Folded newspaper left on the bench.
    g.save();
    g.translate(108, 562);
    g.rotate(-0.08);
    fillRR(g, -24, -9, 48, 18, 2, '#fdf6e0');
    g.fillStyle = '#33555e';
    g.font = '800 9px Georgia, serif';
    g.textAlign = 'center';
    g.fillText('FAJAR', 0, -1);
    g.fillStyle = 'rgba(51,85,94,0.55)';
    g.fillRect(-19, 3, 38, 2.4);
    g.fillRect(-19, 7, 30, 2.4);
    g.restore();
  }
  suitcase(g, 252, 612, 0.95, '#8a5a33', '#5f3d22');
  if (!lying.has('suitcase-missing')) {
    suitcase(g, 206, 612, 0.8, '#b5502e', '#5f3120');
  }
  // Mother waiting with a tote, child waving at the train.
  person(g, 322, 614, 1.02, { skin: '#a9713f', shirt: '#c73e5a', skirt: '#7a3b4f', hat: 'scarf', hatColor: '#f2b33d' });
  fillRR(g, 340, 566, 24, 30, 5, '#e8a13a');
  line(g, 346, 566, 352, 552, 3.5, '#8a5a33');
  person(g, 378, 614, 0.72, { skin: '#c98a5a', shirt: '#37a06f', pants: '#274156', hat: 'cap', hatColor: '#ff7a2e', armUp: true });
  potPlant(g, 428, 614, 0.85, '#e87ab0', 3);
  coffeeCart(g, lying);
}

function coffeeCart(g, lying) {
  const x = 512;
  shadow(g, x, 614, 74);
  // Umbrella first (behind the seller's head, above the cart).
  const umbrella = lying.has('umbrella-color') ? '#0f8a8e' : '#ff7a2e';
  const umbrellaShade = lying.has('umbrella-color') ? '#0a5f63' : '#d95d1e';
  line(g, x + 6, 612, x + 6, 492, 5, '#5f3d22');
  g.fillStyle = umbrella;
  g.beginPath();
  g.moveTo(x - 78, 502);
  g.quadraticCurveTo(x + 6, 428, x + 90, 502);
  for (let i = 5; i >= 0; i--) {
    g.quadraticCurveTo(x - 78 + (i + 0.5) * 28, 514, x - 78 + i * 28, 502);
  }
  g.closePath();
  g.fill();
  g.fillStyle = umbrellaShade;
  for (let i = 0; i < 3; i++) {
    g.beginPath();
    g.moveTo(x + 6, 452);
    g.lineTo(x - 50 + i * 56, 504);
    g.lineTo(x - 22 + i * 56, 504);
    g.closePath();
    g.globalAlpha = 0.55;
    g.fill();
    g.globalAlpha = 1;
  }
  g.fillStyle = '#fdf3d8';
  circle(g, x + 6, 448, 6);
  // Seller behind the cart.
  person(g, x - 34, 614, 0.98, { skin: '#8a5a33', shirt: '#f2b33d', pants: '#274156', hat: 'cap', hatColor: '#0f6b6e' });
  // Cart box, counter, kettle and cups.
  fillRR(g, x - 8, 548, 104, 56, 8, '#0f6b6e');
  fillRR(g, x - 8, 548, 104, 12, 6, 'rgba(255,240,210,0.3)');
  fillRR(g, x - 14, 536, 116, 14, 6, '#8a5a33');
  g.fillStyle = '#fdf3d8';
  g.font = '800 17px Georgia, serif';
  g.textAlign = 'center';
  g.fillText('KOPI', x + 44, 580);
  // Kettle with steam curls.
  ellipse(g, x + 66, 522, 17, 14, '#c7d8d8');
  fillRR(g, x + 58, 504, 16, 8, 3, '#8fa5a8');
  line(g, x + 80, 518, x + 94, 508, 5, '#8fa5a8');
  g.strokeStyle = 'rgba(255,250,240,0.8)';
  g.lineWidth = 3;
  g.lineCap = 'round';
  for (const dx of [-4, 6]) {
    g.beginPath();
    g.moveTo(x + 66 + dx, 500);
    g.quadraticCurveTo(x + 60 + dx, 488, x + 68 + dx, 476);
    g.stroke();
  }
  for (let i = 0; i < 3; i++) {
    fillRR(g, x + 2 + i * 17, 522, 12, 13, 3, '#fdf3d8');
    fillRR(g, x + 2 + i * 17, 522, 12, 4, 2, '#6b3a1e');
  }
  // Cart wheels.
  for (const wx of [x + 8, x + 80]) {
    g.fillStyle = '#12262c';
    circle(g, wx, 608, 11);
    g.fillStyle = '#9fc4c4';
    circle(g, wx, 608, 4);
  }
}
