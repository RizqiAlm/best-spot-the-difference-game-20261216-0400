// scene-harbor.js — "Pelabuhan Jukung": a striped-sail jukung at first
// light, nets on the pier, gulls, and a small lighthouse. One harbour lies.

import {
  SCENE_W, SCENE_H, sky, sunDisc, circle, ring, ellipse, rr, fillRR, line,
  shadow, cloud, bird, perchedBird, person, cat, crate, potPlant, water,
} from './paint-kit.js';

export const harborScene = {
  id: 'pelabuhan-jukung',
  title: 'Pelabuhan Jukung',
  subtitle: 'Perahu pulang sebelum pasar buka',
  elements: [
    'langit persik', 'matahari', 'awan tipis', 'bukit teluk', 'laut pagi',
    'kilau air', 'mercusuar', 'jendela mercusuar', 'karang', 'jukung besar',
    'layar bergaris', 'tiang layar', 'bendera', 'nama perahu', 'nelayan',
    'jukung kecil', 'pelampung merah', 'pelampung kuning', 'dermaga papan',
    'tiang dermaga', 'jaring jemur', 'pelampung jaring', 'keranjang ikan',
    'ikan keranjang', 'peti kayu', 'gulungan tali', 'lentera dermaga',
    'nelayan topi caping', 'perempuan dermaga', 'kucing', 'camar terbang',
    'camar di tiang', 'ember', 'dayung', 'pot bunga', 'papan ikan segar',
    'ikan di jaring', 'jalan cahaya', 'tali tambat', 'outrigger',
  ],
  diffs: [
    { id: 'sail-stripe', x: 296, y: 238, r: 66, kind: 'warna', label: 'Garis layar berganti warna' },
    { id: 'gull-count', x: 452, y: 108, r: 54, kind: 'jumlah', label: 'Camar kurang satu' },
    { id: 'boat-name', x: 296, y: 404, r: 56, kind: 'teks', label: 'Nama perahu berubah' },
    { id: 'flag-color', x: 296, y: 128, r: 44, kind: 'warna', label: 'Bendera tiang berganti' },
    { id: 'lighthouse-window', x: 528, y: 252, r: 44, kind: 'muncul', label: 'Jendela mercusuar padam' },
    { id: 'buoy-color', x: 96, y: 452, r: 46, kind: 'warna', label: 'Pelampung berganti warna' },
    { id: 'net-floats', x: 128, y: 512, r: 54, kind: 'pola', label: 'Pelampung jaring berubah' },
    { id: 'crate-missing', x: 470, y: 566, r: 52, kind: 'hilang', label: 'Satu peti hilang' },
    { id: 'lantern-lit', x: 512, y: 505, r: 46, kind: 'muncul', label: 'Lentera dermaga padam' },
    { id: 'hat-shape', x: 356, y: 540, r: 48, kind: 'arah', label: 'Topi nelayan berubah' },
    { id: 'rope-coil', x: 216, y: 584, r: 46, kind: 'hilang', label: 'Gulungan tali hilang' },
  ],
  paint(g, lying) {
    sky(g, '#17455c', '#d98a5f', '#e8956b', 400);
    sunDisc(g, 300, 372, 40);
    cloud(g, 110, 92, 0.8, 'rgba(255,226,200,0.9)', 'rgba(90,130,150,0.35)');
    cloud(g, 492, 66, 0.65, 'rgba(255,226,200,0.8)', 'rgba(90,130,150,0.3)');
    farHills(g);
    water(g, 392, '#175263');
    sunPath(g);
    lighthouse(g, lying);
    smallBoat(g, 108, 420, 0.62, '#0f6b6e', '#fdf3d8');
    smallBoat(g, 486, 436, 0.55, '#b5502e', '#f6e3ba');
    buoy(g, 96, 452, lying.has('buoy-color') ? '#37a06f' : '#e4572e');
    buoy(g, 520, 486, '#f2b33d');
    bigJukung(g, lying);
    gulls(g, lying);
    pier(g, lying);
  },
};

function farHills(g) {
  g.fillStyle = '#1d4f5e';
  g.beginPath();
  g.moveTo(0, 392);
  g.quadraticCurveTo(90, 318, 210, 372);
  g.quadraticCurveTo(330, 420, 450, 356);
  g.quadraticCurveTo(540, 312, 600, 360);
  g.lineTo(600, 392);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,190,120,0.25)';
  g.beginPath();
  g.moveTo(0, 392);
  g.quadraticCurveTo(90, 318, 210, 372);
  g.lineTo(210, 384);
  g.quadraticCurveTo(90, 332, 0, 402);
  g.closePath();
  g.fill();
}

function sunPath(g) {
  // Broken column of light under the sun.
  for (let i = 0; i < 10; i++) {
    const y = 402 + i * 13;
    const w = 26 + i * 9;
    g.fillStyle = `rgba(255,205,130,${0.5 - i * 0.04})`;
    fillRR(g, 300 - w / 2 + ((i * 37) % 17) - 8, y, w, 5, 2.5, g.fillStyle);
  }
}

function lighthouse(g, lying) {
  // Rocky point and a striped tower on the right.
  ellipse(g, 534, 404, 74, 22, '#274156');
  ellipse(g, 500, 396, 40, 16, '#33555e');
  ellipse(g, 566, 398, 36, 14, '#1b343c');
  const x = 528;
  for (let i = 0; i < 4; i++) {
    const w = 44 - i * 4;
    const y = 392 - (i + 1) * 34;
    fillRR(g, x - w / 2, y, w, 36, 4, i % 2 ? '#fdf3d8' : '#c73e5a');
  }
  fillRR(g, x - 26, 246, 52, 12, 5, '#22383e');
  const lit = !lying.has('lighthouse-window');
  if (lit) {
    const glow = g.createRadialGradient(x, 232, 2, x, 232, 52);
    glow.addColorStop(0, 'rgba(255,224,150,0.75)');
    glow.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = glow;
    circle(g, x, 232, 52);
  }
  fillRR(g, x - 15, 218, 30, 28, 5, lit ? '#ffe9a8' : '#33555e');
  line(g, x, 218, x, 246, 3, '#22383e');
  g.fillStyle = '#22383e';
  g.beginPath();
  g.moveTo(x - 22, 218);
  g.lineTo(x, 194);
  g.lineTo(x + 22, 218);
  g.closePath();
  g.fill();
  fillRR(g, x - 8, 356, 16, 36, 7, '#5f3d22');
}

function buoy(g, x, y, color) {
  ellipse(g, x, y + 12, 24, 6, 'rgba(255,240,210,0.35)');
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(x - 15, y + 10);
  g.quadraticCurveTo(x - 13, y - 16, x, y - 20);
  g.quadraticCurveTo(x + 13, y - 16, x + 15, y + 10);
  g.closePath();
  g.fill();
  fillRR(g, x - 14, y - 4, 28, 7, 3, '#fdf3d8');
  g.fillStyle = '#22383e';
  circle(g, x, y - 24, 5);
}

function smallBoat(g, x, y, s, hull, sail) {
  ellipse(g, x, y + 16 * s, 62 * s, 8 * s, 'rgba(255,240,210,0.3)');
  line(g, x, y, x, y - 92 * s, 5 * s, '#5f3d22');
  g.fillStyle = sail;
  g.beginPath();
  g.moveTo(x + 4 * s, y - 90 * s);
  g.quadraticCurveTo(x + 52 * s, y - 46 * s, x + 6 * s, y - 8 * s);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.beginPath();
  g.moveTo(x + 4 * s, y - 90 * s);
  g.quadraticCurveTo(x + 30 * s, y - 46 * s, x + 6 * s, y - 8 * s);
  g.closePath();
  g.fill();
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(x - 58 * s, y - 6 * s);
  g.quadraticCurveTo(x, y + 26 * s, x + 62 * s, y - 10 * s);
  g.lineTo(x + 48 * s, y + 4 * s);
  g.quadraticCurveTo(x, y + 22 * s, x - 44 * s, y + 4 * s);
  g.closePath();
  g.fill();
  fillRR(g, x - 58 * s, y - 12 * s, 120 * s, 8 * s, 4 * s, '#f6e3ba');
}

function bigJukung(g, lying) {
  const x = 296;
  const waterY = 448;
  ellipse(g, x, waterY + 8, 196, 15, 'rgba(255,240,210,0.32)');
  // Mast, boom and rigging.
  line(g, x, 392, x, 118, 8, '#5f3d22');
  line(g, x, 392, x + 150, 372, 6, '#5f3d22');
  line(g, x, 124, x - 168, 386, 2.5, 'rgba(20,40,46,0.75)');
  line(g, x, 124, x + 172, 378, 2.5, 'rgba(20,40,46,0.75)');
  // Flag at the masthead.
  g.fillStyle = lying.has('flag-color') ? '#37a06f' : '#ff7a2e';
  g.beginPath();
  g.moveTo(x, 112);
  g.quadraticCurveTo(x + 30, 118, x + 44, 126);
  g.quadraticCurveTo(x + 24, 132, x, 138);
  g.closePath();
  g.fill();
  // The great sail: cream canvas with two bold stripes.
  const stripe = lying.has('sail-stripe') ? '#0f8a8e' : '#e4572e';
  g.save();
  g.beginPath();
  g.moveTo(x + 8, 132);
  g.quadraticCurveTo(x + 158, 238, x + 146, 366);
  g.lineTo(x + 8, 384);
  g.closePath();
  g.clip();
  const canvasGrad = g.createLinearGradient(x, 130, x + 160, 390);
  canvasGrad.addColorStop(0, '#fff6dd');
  canvasGrad.addColorStop(1, '#ecd3a0');
  g.fillStyle = canvasGrad;
  g.fillRect(x, 120, 170, 280);
  g.fillStyle = stripe;
  g.save();
  g.translate(x, 130);
  g.rotate(0.32);
  g.fillRect(-20, 62, 240, 34);
  g.fillRect(-20, 150, 240, 34);
  g.restore();
  g.fillStyle = 'rgba(120,80,40,0.16)';
  for (let i = 0; i < 4; i++) g.fillRect(x + 30 + i * 34, 130, 3, 260);
  g.restore();
  g.strokeStyle = 'rgba(95,61,34,0.7)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x + 8, 132);
  g.quadraticCurveTo(x + 158, 238, x + 146, 366);
  g.lineTo(x + 8, 384);
  g.closePath();
  g.stroke();
  // Small foresail on the other side.
  g.fillStyle = '#f6e3ba';
  g.beginPath();
  g.moveTo(x - 8, 150);
  g.quadraticCurveTo(x - 104, 262, x - 128, 378);
  g.lineTo(x - 8, 384);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(0,0,0,0.10)';
  g.beginPath();
  g.moveTo(x - 8, 150);
  g.quadraticCurveTo(x - 62, 262, x - 74, 380);
  g.lineTo(x - 8, 384);
  g.closePath();
  g.fill();
  // Hull: long teal jukung with outriggers and a painted name.
  for (const side of [-1, 1]) {
    line(g, x + side * 60, 404, x + side * 168, 442, 6, '#5f3d22');
    ellipse(g, x + side * 172, 448, 42, 8, '#8a5a33');
    ellipse(g, x + side * 172, 445, 42, 5, '#b98a4e');
  }
  const hull = g.createLinearGradient(0, 380, 0, 452);
  hull.addColorStop(0, '#12808a');
  hull.addColorStop(1, '#0a4a52');
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(x - 186, 378);
  g.quadraticCurveTo(x - 196, 428, x - 120, 444);
  g.lineTo(x + 128, 444);
  g.quadraticCurveTo(x + 196, 424, x + 188, 372);
  g.quadraticCurveTo(x + 120, 398, x, 400);
  g.quadraticCurveTo(x - 120, 398, x - 186, 378);
  g.closePath();
  g.fill();
  g.fillStyle = '#ff9a3c';
  g.beginPath();
  g.moveTo(x - 186, 378);
  g.quadraticCurveTo(x, 404, x + 188, 372);
  g.lineTo(x + 186, 388);
  g.quadraticCurveTo(x, 418, x - 182, 392);
  g.closePath();
  g.fill();
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 24px Georgia, serif';
  g.fillText(lying.has('boat-name') ? 'REJEKI FAJAR' : 'REZEKI FAJAR', x, 428);
  // Fisherman at the stern, baskets amidships.
  person(g, x - 128, 404, 0.92, { skin: '#8a5a33', shirt: '#e4572e', pants: '#274156', hat: 'cone' });
  line(g, x - 118, 372, x - 176, 430, 5, '#8a5a33');
  basket(g, x + 66, 404, 0.9);
  basket(g, x + 112, 400, 0.75);
}

function basket(g, x, y, s) {
  shadow(g, x, y + 2 * s, 30 * s);
  g.fillStyle = '#b98a4e';
  g.beginPath();
  g.moveTo(x - 28 * s, y - 30 * s);
  g.lineTo(x + 28 * s, y - 30 * s);
  g.lineTo(x + 20 * s, y);
  g.lineTo(x - 20 * s, y);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(90,60,25,0.55)';
  g.lineWidth = 2.4 * s;
  for (let i = 0; i < 3; i++) line(g, x - 26 * s, y - (24 - i * 9) * s, x + 26 * s, y - (24 - i * 9) * s, 2.4 * s, 'rgba(90,60,25,0.55)');
  // Fish tails poking out of the top.
  for (const dx of [-16, -4, 9, 19]) {
    g.fillStyle = '#9fc4c4';
    g.beginPath();
    g.moveTo(x + dx * s, y - 30 * s);
    g.lineTo(x + (dx - 6) * s, y - 44 * s);
    g.lineTo(x + (dx + 7) * s, y - 42 * s);
    g.closePath();
    g.fill();
  }
  ellipse(g, x, y - 30 * s, 28 * s, 6 * s, '#8a6a35');
}

function gulls(g, lying) {
  const count = lying.has('gull-count') ? 3 : 4;
  const spots = [[408, 96, 1.1, 0.5], [458, 122, 0.95, -0.3], [506, 92, 1.05, 0.7], [446, 66, 0.85, 0.2]];
  for (let i = 0; i < count; i++) {
    bird(g, spots[i][0], spots[i][1], spots[i][2], '#fdf6e8', spots[i][3]);
  }
  bird(g, 168, 84, 1.0, '#fdf6e8', 0.4);
  bird(g, 214, 116, 0.85, '#f0dfbc', -0.2);
}

function pier(g, lying) {
  // Plank deck across the foreground.
  const deck = g.createLinearGradient(0, 496, 0, SCENE_H);
  deck.addColorStop(0, '#8a5a33');
  deck.addColorStop(1, '#5f3d22');
  g.fillStyle = deck;
  g.fillRect(0, 500, SCENE_W, SCENE_H - 500);
  g.strokeStyle = 'rgba(40,24,10,0.55)';
  g.lineWidth = 3;
  for (let x = 0; x <= SCENE_W; x += 60) line(g, x, 500, x - 10, SCENE_H, 3, 'rgba(40,24,10,0.45)');
  line(g, 0, 540, SCENE_W, 540, 3, 'rgba(40,24,10,0.4)');
  line(g, 0, 584, SCENE_W, 584, 3, 'rgba(40,24,10,0.4)');
  fillRR(g, 0, 492, SCENE_W, 12, 4, '#a9743f');
  for (const px of [36, 196, 356, 516]) {
    fillRR(g, px, 470, 16, 44, 5, '#4a3520');
    fillRR(g, px - 3, 464, 22, 12, 5, '#6b4a2c');
  }
  perchedBird(g, 44, 452, 1.0, '#e8eef0', '#ffffff');
  // Drying net on a frame, left.
  netFrame(g, lying);
  // Fish stall sign, right of centre.
  stallSign(g);
  // People and props.
  person(g, 356, 612, 1.0, {
    skin: '#a9713f', shirt: '#0f8a8e', pants: '#274156',
    hat: lying.has('hat-shape') ? 'cap' : 'cone',
    hatColor: '#e4572e',
  });
  basket(g, 404, 612, 1.0);
  person(g, 262, 614, 0.94, { skin: '#8a5a33', shirt: '#f2b33d', pants: '#5f3d22', hat: 'bun' });
  if (!lying.has('rope-coil')) {
    ring(g, 216, 592, 24, 7, '#b98a4e');
    ring(g, 216, 592, 14, 6, '#a9743f');
    ring(g, 216, 592, 6, 5, '#8a5a33');
  }
  crate(g, 470, 614, 1.0, '#a9743f');
  if (!lying.has('crate-missing')) crate(g, 470, 574, 0.9, '#b98a4e');
  lanternPost(g, 540, lying);
  cat(g, 150, 614, 0.95, '#e8e0d0');
  potPlant(g, 576, 616, 0.8, '#e87ab0', 3);
  // Bucket and leaning oar.
  fillRR(g, 308, 584, 30, 30, 4, '#c73e5a');
  fillRR(g, 308, 584, 30, 8, 4, 'rgba(255,240,210,0.4)');
  line(g, 496, 612, 470, 528, 6, '#8a5a33');
  ellipse(g, 468, 522, 9, 16, '#a9743f');
}

function netFrame(g, lying) {
  line(g, 56, 612, 56, 478, 7, '#5f3d22');
  line(g, 196, 612, 196, 478, 7, '#5f3d22');
  line(g, 48, 486, 204, 486, 6, '#5f3d22');
  // Net mesh.
  g.strokeStyle = 'rgba(230,240,235,0.65)';
  g.lineWidth = 1.8;
  for (let i = 0; i <= 8; i++) {
    line(g, 60 + i * 16.5, 490, 66 + i * 16.5, 566, 1.8, 'rgba(230,240,235,0.55)');
  }
  for (let i = 0; i <= 5; i++) {
    line(g, 58, 492 + i * 15, 196, 492 + i * 15, 1.8, 'rgba(230,240,235,0.55)');
  }
  // Floats along the top rope: round corks or square foam blocks.
  const square = lying.has('net-floats');
  for (let i = 0; i < 7; i++) {
    const fx = 66 + i * 20;
    if (square) fillRR(g, fx - 7, 478, 14, 14, 2, '#f2b33d');
    else {
      g.fillStyle = '#e4572e';
      circle(g, fx, 485, 7.5);
      g.fillStyle = 'rgba(255,255,255,0.7)';
      circle(g, fx - 2.5, 482.5, 2.4);
    }
  }
  // A caught fish still tangled in the net.
  ellipse(g, 150, 532, 17, 7, '#9fc4c4');
  g.fillStyle = '#7fb8b4';
  g.beginPath();
  g.moveTo(166, 532);
  g.lineTo(180, 522);
  g.lineTo(180, 542);
  g.closePath();
  g.fill();
  g.fillStyle = '#22383e';
  circle(g, 140, 530, 2.6);
}

function stallSign(g) {
  fillRR(g, 376, 492, 128, 40, 8, '#fdf3d8');
  g.strokeStyle = '#0f6b6e';
  g.lineWidth = 3.5;
  rr(g, 376, 492, 128, 40, 8);
  g.stroke();
  g.fillStyle = '#0a4a52';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 19px Georgia, serif';
  g.fillText('IKAN SEGAR', 440, 513);
  line(g, 394, 532, 394, 560, 5, '#5f3d22');
  line(g, 486, 532, 486, 560, 5, '#5f3d22');
}

function lanternPost(g, x, lying) {
  line(g, x, 614, x, 486, 7, '#22383e');
  line(g, x, 486, x - 26, 486, 6, '#22383e');
  const lit = !lying.has('lantern-lit');
  if (lit) {
    const glow = g.createRadialGradient(x - 30, 508, 2, x - 30, 508, 48);
    glow.addColorStop(0, 'rgba(255,214,130,0.65)');
    glow.addColorStop(1, 'rgba(255,214,130,0)');
    g.fillStyle = glow;
    circle(g, x - 30, 508, 48);
  }
  fillRR(g, x - 44, 488, 28, 38, 6, '#22383e');
  fillRR(g, x - 39, 494, 18, 26, 4, lit ? '#ffe9a8' : '#4d6a72');
  line(g, x - 30, 494, x - 30, 520, 2.5, '#22383e');
}
