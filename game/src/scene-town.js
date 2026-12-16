// scene-town.js — "Warung Kopi" and "Pasar Malam": a coffee stall under
// string bulbs, then the night market ferris wheel. Both have a lying twin.

import {
  SCENE_W, SCENE_H, sky, circle, ring, ellipse, rr, fillRR, line,
  shadow, cloud, person, cat, crate, potPlant, festoon, hangingLamp,
} from './paint-kit.js';

export const warungScene = {
  id: 'warung-kopi',
  title: 'Warung Kopi',
  subtitle: 'Kopi tubruk, obrolan sampai larut',
  elements: [
    'langit ungu', 'bulan sabit', 'bintang', 'atap warung', 'papan warung',
    'bohlam gantung', 'tali lampu', 'meja satu', 'meja dua', 'bangku plastik',
    'gelas kopi', 'gorengan', 'teko besar', 'uap teko', 'penjual',
    'celemek', 'pelanggan topi', 'pembaca koran', 'koran', 'papan menu',
    'rak gelas', 'toples', 'kompor', 'api kompor', 'panci', 'kucing',
    'pot bunga', 'helm', 'radio tua', 'antena', 'jam dinding', 'poster kopi',
    'lantai semen', 'ember cuci', 'gelas bersih', 'tembok bata',
    'atap rumah jauh', 'jendela jauh', 'lampu gantung', 'meja kasir',
  ],
  diffs: [
    { id: 'menu-text', x: 478, y: 250, r: 56, kind: 'teks', label: 'Harga di menu berubah' },
    { id: 'bulb-out', x: 300, y: 150, r: 50, kind: 'muncul', label: 'Bohlam tengah padam' },
    { id: 'kettle-steam', x: 150, y: 330, r: 50, kind: 'hilang', label: 'Uap teko hilang' },
    { id: 'cat-warung', x: 516, y: 556, r: 46, kind: 'hilang', label: 'Kucing warung hilang' },
    { id: 'helmet-color', x: 444, y: 522, r: 48, kind: 'warna', label: 'Helm berganti warna' },
    { id: 'clock-warung', x: 96, y: 356, r: 46, kind: 'arah', label: 'Jam dinding beda' },
    { id: 'jar-count', x: 262, y: 300, r: 52, kind: 'jumlah', label: 'Toples berkurang satu' },
    { id: 'apron-color', x: 150, y: 452, r: 52, kind: 'warna', label: 'Celemek penjual berganti' },
    { id: 'newspaper-warung', x: 330, y: 500, r: 52, kind: 'pola', label: 'Koran terbalik' },
    { id: 'poster-warung', x: 556, y: 330, r: 46, kind: 'teks', label: 'Poster berubah' },
    { id: 'moon-warung', x: 516, y: 84, r: 48, kind: 'arah', label: 'Bulan berbalik arah' },
  ],
  paint(g, lying) {
    sky(g, '#2a2a55', '#5a3a63', '#c96f4a', 330);
    stars(g);
    moon(g, lying);
    cloud(g, 140, 96, 0.7, 'rgba(240,220,230,0.55)', 'rgba(90,80,130,0.4)');
    rooftops(g);
    stall(g, lying);
    festoon(g, 30, 128, 300, 118, 44, 7, ['#ffd166', '#ff9a3c', '#fdf3d8']);
    festoon(g, 300, 118, 574, 130, 44, 7, ['#fdf3d8', '#ffd166', '#ff9a3c']);
    if (lying.has('bulb-out')) {
      // One dead bulb drawn over the middle of the string.
      g.fillStyle = '#4d4455';
      circle(g, 300, 152, 7);
      ring(g, 300, 152, 7, 2, 'rgba(20,16,30,0.7)');
    }
    tables(g, lying);
  },
};

function stars(g) {
  g.fillStyle = 'rgba(255,246,220,0.9)';
  const spots = [[60, 52], [150, 34], [238, 66], [330, 40], [420, 58], [560, 150], [44, 150], [380, 110]];
  for (const [x, y] of spots) {
    circle(g, x, y, 2.4);
    line(g, x - 6, y, x + 6, y, 1.6, 'rgba(255,246,220,0.55)');
    line(g, x, y - 6, x, y + 6, 1.6, 'rgba(255,246,220,0.55)');
  }
}

function moon(g, lying) {
  const x = 516;
  const y = 84;
  const flip = lying.has('moon-warung') ? -1 : 1;
  const glow = g.createRadialGradient(x, y, 8, x, y, 62);
  glow.addColorStop(0, 'rgba(255,240,200,0.5)');
  glow.addColorStop(1, 'rgba(255,240,200,0)');
  g.fillStyle = glow;
  circle(g, x, y, 62);
  g.fillStyle = '#fdf3d8';
  circle(g, x, y, 30);
  g.fillStyle = '#3a3560';
  circle(g, x + 15 * flip, y - 7, 26);
}

function rooftops(g) {
  g.fillStyle = '#241f42';
  g.beginPath();
  g.moveTo(0, 330);
  g.lineTo(0, 262);
  g.lineTo(70, 226);
  g.lineTo(150, 262);
  g.lineTo(150, 300);
  g.lineTo(240, 252);
  g.lineTo(330, 300);
  g.lineTo(330, 330);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(420, 330);
  g.lineTo(420, 276);
  g.lineTo(510, 232);
  g.lineTo(600, 276);
  g.lineTo(600, 330);
  g.closePath();
  g.fill();
  for (const [x, y] of [[52, 286], [110, 292], [262, 300], [478, 292], [548, 300]]) {
    fillRR(g, x, y, 15, 19, 2, '#ffd98a');
  }
  // Antenna on a far roof.
  line(g, 262, 252, 262, 206, 3, '#171331');
  line(g, 238, 218, 286, 218, 3, '#171331');
  line(g, 246, 232, 278, 232, 3, '#171331');
}

function stall(g, lying) {
  // Back wall, corrugated roof and the big name board.
  fillRR(g, 36, 300, 528, 220, 8, '#6e4630');
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let y = 322; y < 516; y += 26) g.fillRect(36, y, 528, 3);
  for (let x = 70; x < 560; x += 52) g.fillRect(x, 300, 3, 220);
  const roof = g.createLinearGradient(0, 238, 0, 306);
  roof.addColorStop(0, '#8a4a3a');
  roof.addColorStop(1, '#6e3628');
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(16, 306);
  g.lineTo(70, 244);
  g.lineTo(530, 244);
  g.lineTo(584, 306);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(40,18,12,0.5)';
  g.lineWidth = 3;
  for (let x = 60; x < 560; x += 34) line(g, x, 252, x - 16, 302, 3, 'rgba(40,18,12,0.45)');
  fillRR(g, 176, 196, 248, 52, 12, '#fdf3d8');
  g.strokeStyle = '#b5502e';
  g.lineWidth = 4;
  rr(g, 176, 196, 248, 52, 12);
  g.stroke();
  g.fillStyle = '#7a2e1e';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 33px Georgia, serif';
  g.fillText('WARUNG KOPI', 300, 223);
  // Counter with the kettle, stove and jar shelf.
  fillRR(g, 56, 470, 250, 74, 8, '#4a3520');
  fillRR(g, 48, 456, 266, 18, 7, '#8a5a33');
  kettle(g, 150, 456, lying);
  stove(g, 232, 456);
  jarShelf(g, lying);
  wallClock(g, lying);
  menuBoard(g, lying);
  poster(g, lying);
  radio(g, 96, 392);
  // Seller behind the counter.
  person(g, 150, 470, 1.02, { skin: '#a9713f', shirt: '#f2b33d', pants: '#274156', hat: 'bun' });
  fillRR(g, 134, 416, 32, 42, 7, lying.has('apron-color') ? '#0f8a8e' : '#c73e5a');
  fillRR(g, 134, 416, 32, 9, 4, 'rgba(255,240,210,0.4)');
  hangingLamp(g, 150, 330, 0.95, true, '#7a2e1e');
  hangingLamp(g, 452, 330, 0.95, true, '#7a2e1e');
}

function kettle(g, x, y, lying) {
  ellipse(g, x, y - 20, 30, 25, '#c7d8d8');
  ellipse(g, x - 8, y - 30, 14, 10, 'rgba(255,255,255,0.65)');
  fillRR(g, x - 13, y - 50, 26, 10, 4, '#8fa5a8');
  g.fillStyle = '#22383e';
  circle(g, x, y - 54, 5.5);
  line(g, x + 26, y - 30, x + 46, y - 46, 8, '#aebfc2');
  g.strokeStyle = '#5f7378';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(x - 30, y - 28, 14, Math.PI * 0.4, Math.PI * 1.5);
  g.stroke();
  if (!lying.has('kettle-steam')) {
    g.strokeStyle = 'rgba(255,250,240,0.9)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    for (const dx of [-8, 4, 16]) {
      g.beginPath();
      g.moveTo(x + dx, y - 62);
      g.quadraticCurveTo(x + dx - 9, y - 84, x + dx + 3, y - 106);
      g.stroke();
    }
  }
}

function stove(g, x, y) {
  fillRR(g, x - 24, y - 30, 48, 30, 5, '#33555e');
  ellipse(g, x, y - 34, 22, 15, '#22383e');
  fillRR(g, x - 20, y - 52, 40, 20, 6, '#8fa5a8');
  fillRR(g, x - 20, y - 52, 40, 6, 3, 'rgba(255,255,255,0.5)');
  // Blue-orange flame ring.
  for (let i = 0; i < 5; i++) {
    const fx = x - 16 + i * 8;
    g.fillStyle = i % 2 ? '#ff9a3c' : '#5ab0e8';
    g.beginPath();
    g.moveTo(fx - 4, y - 30);
    g.quadraticCurveTo(fx, y - 44, fx + 4, y - 30);
    g.closePath();
    g.fill();
  }
}

function jarShelf(g, lying) {
  fillRR(g, 196, 330, 150, 10, 4, '#5f3d22');
  const jars = lying.has('jar-count') ? 3 : 4;
  const contents = ['#f2d060', '#e8a13a', '#fdf3d8', '#c98a5a'];
  for (let i = 0; i < jars; i++) {
    const x = 216 + i * 36;
    fillRR(g, x - 14, 292, 28, 38, 6, 'rgba(200,230,230,0.5)');
    fillRR(g, x - 11, 306, 22, 21, 4, contents[i]);
    fillRR(g, x - 15, 286, 30, 9, 4, '#b5502e');
  }
  // Stacked clean glasses below the shelf.
  for (let i = 0; i < 3; i++) {
    fillRR(g, 214 + i * 30, 352, 18, 22, 3, 'rgba(200,230,230,0.55)');
    fillRR(g, 214 + i * 30, 352, 18, 5, 2, 'rgba(255,255,255,0.7)');
  }
}

function wallClock(g, lying) {
  const x = 96;
  const y = 356;
  g.fillStyle = '#fdf3d8';
  circle(g, x, y, 27);
  ring(g, x, y, 27, 5, '#7a2e1e');
  for (let i = 0; i < 12; i += 3) {
    const a = (i / 12) * Math.PI * 2;
    line(g, x + Math.sin(a) * 19, y - Math.cos(a) * 19, x + Math.sin(a) * 23, y - Math.cos(a) * 23, 3, '#7a2e1e');
  }
  const hour = lying.has('clock-warung') ? 9.5 : 8.5;
  const ha = (hour / 12) * Math.PI * 2;
  const ma = (30 / 60) * Math.PI * 2;
  line(g, x, y, x + Math.sin(ha) * 14, y - Math.cos(ha) * 14, 4.5, '#33555e');
  line(g, x, y, x + Math.sin(ma) * 20, y - Math.cos(ma) * 20, 3.5, '#b5502e');
  g.fillStyle = '#b5502e';
  circle(g, x, y, 3.6);
}

function menuBoard(g, lying) {
  fillRR(g, 404, 196, 148, 108, 9, '#22383e');
  g.strokeStyle = '#f2b33d';
  g.lineWidth = 3;
  rr(g, 404, 196, 148, 108, 9);
  g.stroke();
  g.fillStyle = '#f2b33d';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 19px Georgia, serif';
  g.fillText('MENU', 478, 218);
  g.fillStyle = '#fdf3d8';
  g.font = '700 15.5px Georgia, serif';
  g.fillText(lying.has('menu-text') ? 'KOPI ..... 6rb' : 'KOPI ..... 5rb', 478, 246);
  g.fillText('TEH ....... 4rb', 478, 270);
  g.fillText('GORENGAN 2rb', 478, 294);
}

function poster(g, lying) {
  fillRR(g, 528, 300, 56, 74, 4, '#f6e7c8');
  g.fillStyle = '#b5502e';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 15px Georgia, serif';
  g.fillText(lying.has('poster-warung') ? 'NGOPI' : 'KOPI', 556, 320);
  g.fillText(lying.has('poster-warung') ? 'DULU' : 'TUBRUK', 556, 340);
  ellipse(g, 556, 358, 13, 8, '#6b3a1e');
  fillRR(g, 544, 352, 24, 12, 3, '#fdf3d8');
}

function radio(g, x, y) {
  fillRR(g, x - 34, y - 24, 68, 44, 8, '#a34a2e');
  fillRR(g, x - 34, y - 24, 68, 10, 5, 'rgba(255,240,210,0.35)');
  g.fillStyle = '#5f3120';
  circle(g, x - 16, y - 2, 13);
  g.fillStyle = '#f2b33d';
  circle(g, x + 16, y - 10, 6);
  circle(g, x + 16, y + 6, 6);
  line(g, x + 26, y - 24, x + 52, y - 72, 3, '#c7d8d8');
  g.fillStyle = '#c7d8d8';
  circle(g, x + 52, y - 72, 3.5);
}

function tables(g, lying) {
  // Cement floor.
  const floor = g.createLinearGradient(0, 520, 0, SCENE_H);
  floor.addColorStop(0, '#4d4455');
  floor.addColorStop(1, '#332c40');
  g.fillStyle = floor;
  g.fillRect(0, 520, SCENE_W, SCENE_H - 520);
  g.strokeStyle = 'rgba(255,240,210,0.10)';
  g.lineWidth = 2;
  for (let x = 80; x < SCENE_W; x += 110) line(g, x, 520, x - 16, SCENE_H, 2, 'rgba(255,240,210,0.10)');
  // Table one: reader with a newspaper.
  tableSet(g, 330, 540);
  person(g, 282, 606, 1.0, { skin: '#c98a5a', shirt: '#0f8a8e', pants: '#274156', hat: 'cap', hatColor: '#f2b33d' });
  newspaper(g, 330, 500, lying.has('newspaper-warung'));
  coffeeGlass(g, 366, 532);
  fritters(g, 306, 536);
  // Table two: helmet resting beside a glass.
  tableSet(g, 472, 556);
  person(g, 524, 614, 1.0, { skin: '#8a5a33', shirt: '#c73e5a', pants: '#33555e', hat: 'bun', flip: true });
  helmet(g, 444, 534, lying.has('helmet-color') ? '#0f8a8e' : '#e4572e');
  coffeeGlass(g, 492, 548);
  if (!lying.has('cat-warung')) cat(g, 556, 606, 0.95, '#e8e0d0', -1);
  potPlant(g, 52, 612, 0.9, '#e87ab0', 3);
  crate(g, 118, 614, 0.85, '#8a5a33');
  // Wash bucket with glasses.
  fillRR(g, 196, 578, 40, 34, 5, '#33555e');
  ellipse(g, 216, 578, 20, 6, '#7fb8b4');
  fillRR(g, 204, 560, 14, 18, 3, 'rgba(200,230,230,0.6)');
  fillRR(g, 222, 562, 14, 16, 3, 'rgba(200,230,230,0.6)');
}

function tableSet(g, x, y) {
  shadow(g, x, y + 66, 58);
  line(g, x - 34, y + 8, x - 42, y + 64, 6, '#5f3d22');
  line(g, x + 34, y + 8, x + 42, y + 64, 6, '#5f3d22');
  fillRR(g, x - 58, y - 6, 116, 15, 7, '#8a5a33');
  fillRR(g, x - 58, y - 6, 116, 6, 3, 'rgba(255,240,210,0.35)');
  // Plastic stool.
  fillRR(g, x - 86, y + 34, 40, 10, 4, '#0f8a8e');
  line(g, x - 80, y + 44, x - 84, y + 70, 6, '#0a5f63');
  line(g, x - 52, y + 44, x - 48, y + 70, 6, '#0a5f63');
}

function newspaper(g, x, y, upsideDown) {
  g.save();
  g.translate(x, y);
  g.rotate(upsideDown ? Math.PI - 0.06 : -0.06);
  fillRR(g, -40, -28, 80, 56, 3, '#fdf6e0');
  g.fillStyle = '#33555e';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 14px Georgia, serif';
  g.fillText('FAJAR PAGI', 0, -16);
  g.fillStyle = 'rgba(51,85,94,0.55)';
  for (let i = 0; i < 4; i++) g.fillRect(-32, -4 + i * 9, 64 - (i % 2) * 14, 3.4);
  fillRR(g, 12, -6, 22, 18, 2, '#b8ccd0');
  g.restore();
}

function coffeeGlass(g, x, y) {
  fillRR(g, x - 11, y - 20, 22, 20, 3, 'rgba(210,235,235,0.65)');
  fillRR(g, x - 9, y - 15, 18, 13, 2, '#4a2a16');
  ellipse(g, x, y - 15, 9, 3, '#8a5a33');
  g.strokeStyle = 'rgba(255,250,240,0.85)';
  g.lineWidth = 2.6;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 3, y - 26);
  g.quadraticCurveTo(x - 8, y - 36, x - 2, y - 46);
  g.stroke();
}

function fritters(g, x, y) {
  ellipse(g, x, y, 24, 8, '#fdf3d8');
  ellipse(g, x - 9, y - 6, 11, 7, '#e8a13a');
  ellipse(g, x + 8, y - 7, 12, 8, '#d98a2e');
  ellipse(g, x, y - 12, 10, 7, '#f2b33d');
}

function helmet(g, x, y, color) {
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, 24, Math.PI, 0);
  g.lineTo(x + 24, y + 6);
  g.lineTo(x - 24, y + 6);
  g.closePath();
  g.fill();
  fillRR(g, x - 26, y + 2, 52, 7, 3, 'rgba(0,0,0,0.25)');
  g.fillStyle = 'rgba(120,200,220,0.75)';
  g.beginPath();
  g.arc(x + 6, y - 2, 17, Math.PI * 1.05, Math.PI * 1.75);
  g.lineTo(x + 6, y - 2);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.7)';
  ellipse(g, x - 11, y - 15, 8, 4.5, 'rgba(255,255,255,0.7)');
}

export const pasarMalamScene = {
  id: 'pasar-malam',
  title: 'Pasar Malam',
  subtitle: 'Lampu-lampu mulai menyala',
  elements: [
    'langit indigo', 'bulan penuh', 'bintang', 'bianglala', 'gondola',
    'lampu bianglala', 'poros', 'tenda lempar gelang', 'atap tenda garis',
    'botol hadiah', 'boneka hadiah', 'penjual balon', 'balon warna',
    'gerobak arum manis', 'arum manis', 'penjual arum manis', 'anak menunjuk',
    'ibu pengunjung', 'festoon', 'tiang lampu', 'gerobak sate', 'asap sate',
    'kipas sate', 'penjual sate', 'kucing', 'pot bunga', 'papan pasar',
    'bendera segitiga', 'odong-odong', 'kuda odong-odong', 'tanah lapang',
    'genangan cahaya', 'gelang lempar', 'tali balon', 'roda gerobak',
    'lampu tenda', 'bayangan bianglala', 'penyangga bianglala', 'peti kayu',
    'lampu pasar',
  ],
  diffs: [
    { id: 'gondola-color', x: 175, y: 156, r: 52, kind: 'warna', label: 'Gondola atas berganti warna' },
    { id: 'balloon-count', x: 452, y: 220, r: 58, kind: 'jumlah', label: 'Balon kurang satu' },
    { id: 'sign-pasar', x: 300, y: 96, r: 58, kind: 'teks', label: 'Papan pasar berubah' },
    { id: 'cotton-candy', x: 108, y: 470, r: 52, kind: 'warna', label: 'Arum manis berganti warna' },
    { id: 'prize-doll', x: 388, y: 382, r: 50, kind: 'hilang', label: 'Boneka hadiah hilang' },
    { id: 'lamp-pasar', x: 552, y: 380, r: 48, kind: 'muncul', label: 'Lampu pasar padam' },
    { id: 'horse-color', x: 478, y: 540, r: 54, kind: 'warna', label: 'Kuda odong-odong berganti' },
    { id: 'satay-smoke', x: 250, y: 470, r: 50, kind: 'hilang', label: 'Asap sate hilang' },
    { id: 'cat-pasar', x: 196, y: 590, r: 46, kind: 'hilang', label: 'Kucing pasar hilang' },
    { id: 'bunting-pattern', x: 452, y: 120, r: 54, kind: 'pola', label: 'Bendera segitiga berubah' },
    { id: 'kid-hat', x: 386, y: 540, r: 48, kind: 'warna', label: 'Topi anak berganti' },
    { id: 'moon-pasar', x: 66, y: 76, r: 46, kind: 'jumlah', label: 'Bintang dekat bulan hilang' },
  ],
  paint(g, lying) {
    sky(g, '#141433', '#2e2a5e', '#5e3a63', 420);
    stars(g);
    fullMoon(g, lying);
    ferrisWheel(g, lying);
    gateSign(g, lying);
    bunting(g, lying);
    festoon(g, 240, 150, 580, 170, 52, 8, ['#ffd166', '#e87ab0', '#7fe0d4']);
    stallsPasar(g, lying);
    crowd(g, lying);
  },
};

function fullMoon(g, lying) {
  const glow = g.createRadialGradient(66, 76, 8, 66, 76, 66);
  glow.addColorStop(0, 'rgba(255,244,210,0.55)');
  glow.addColorStop(1, 'rgba(255,244,210,0)');
  g.fillStyle = glow;
  circle(g, 66, 76, 66);
  g.fillStyle = '#fdf3d8';
  circle(g, 66, 76, 30);
  g.fillStyle = 'rgba(200,180,140,0.55)';
  circle(g, 54, 66, 7);
  circle(g, 78, 88, 5.5);
  circle(g, 62, 92, 4.5);
  if (!lying.has('moon-pasar')) {
    g.fillStyle = '#fff6d8';
    circle(g, 116, 52, 4);
    line(g, 106, 52, 126, 52, 2, 'rgba(255,246,216,0.8)');
    line(g, 116, 42, 116, 62, 2, 'rgba(255,246,216,0.8)');
  }
}

function ferrisWheel(g, lying) {
  const x = 150;
  const y = 252;
  const r = 128;
  // Support legs.
  line(g, x, y, x - 78, 470, 10, '#33555e');
  line(g, x, y, x + 78, 470, 10, '#33555e');
  line(g, x - 52, 400, x + 52, 400, 7, '#33555e');
  // Rim and spokes with bulbs.
  ring(g, x, y, r, 7, '#7fe0d4');
  ring(g, x, y, r - 26, 4, 'rgba(127,224,212,0.55)');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2;
    line(g, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, 4, 'rgba(180,240,235,0.8)');
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    g.fillStyle = i % 3 === 0 ? '#ffd166' : i % 3 === 1 ? '#e87ab0' : '#fdf3d8';
    circle(g, x + Math.cos(a) * r, y + Math.sin(a) * r, 5);
  }
  // Gondolas hanging around the rim; the top one is the lying detail.
  const colors = ['#e4572e', '#f2b33d', '#0f8a8e', '#c73e5a', '#37a06f', '#e87ab0', '#5ab0e8', '#f28c28'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2 + 0.2;
    const gx = x + Math.cos(a) * r;
    const gy = y + Math.sin(a) * r;
    const color = i === 0 && lying.has('gondola-color') ? '#37a06f' : colors[i];
    line(g, gx, gy, gx, gy + 16, 4, '#c7d8d8');
    fillRR(g, gx - 21, gy + 14, 42, 30, 9, color);
    fillRR(g, gx - 21, gy + 14, 42, 10, 5, 'rgba(255,255,255,0.35)');
    g.fillStyle = '#fdf3d8';
    circle(g, gx - 8, gy + 22, 5.5);
    circle(g, gx + 8, gy + 22, 5.5);
  }
  g.fillStyle = '#ffd166';
  circle(g, x, y, 17);
  g.fillStyle = '#b5502e';
  circle(g, x, y, 8);
}

function gateSign(g, lying) {
  fillRR(g, 196, 66, 208, 54, 14, '#c73e5a');
  g.strokeStyle = '#ffd166';
  g.lineWidth = 4;
  rr(g, 196, 66, 208, 54, 14);
  g.stroke();
  for (let i = 0; i < 9; i++) {
    g.fillStyle = i % 2 ? '#ffd166' : '#fdf3d8';
    circle(g, 214 + i * 21.5, 76, 4.4);
    circle(g, 214 + i * 21.5, 110, 4.4);
  }
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 31px Georgia, serif';
  g.fillText(lying.has('sign-pasar') ? 'PASAR MALAM!' : 'PASAR MALAM', 300, 94);
  line(g, 220, 120, 220, 176, 7, '#33555e');
  line(g, 380, 120, 380, 176, 7, '#33555e');
}

function bunting(g, lying) {
  // Triangle flags strung across the top right.
  g.strokeStyle = 'rgba(220,230,240,0.7)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(410, 96);
  g.quadraticCurveTo(500, 140, 596, 104);
  g.stroke();
  const palette = ['#e4572e', '#f2b33d', '#0f8a8e', '#e87ab0', '#37a06f', '#5ab0e8'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const x = (1 - t) * (1 - t) * 410 + 2 * (1 - t) * t * 500 + t * t * 596;
    const y = (1 - t) * (1 - t) * 96 + 2 * (1 - t) * t * 140 + t * t * 104;
    g.fillStyle = lying.has('bunting-pattern') ? '#fdf3d8' : palette[i % palette.length];
    g.beginPath();
    g.moveTo(x - 13, y);
    g.lineTo(x + 13, y);
    g.lineTo(x, y + 30);
    g.closePath();
    g.fill();
    if (lying.has('bunting-pattern')) {
      g.fillStyle = palette[i % palette.length];
      circle(g, x, y + 11, 4.5);
    }
  }
}

function stallsPasar(g, lying) {
  // Ground with pools of light.
  const ground = g.createLinearGradient(0, 470, 0, SCENE_H);
  ground.addColorStop(0, '#3a3358');
  ground.addColorStop(1, '#241f42');
  g.fillStyle = ground;
  g.fillRect(0, 470, SCENE_W, SCENE_H - 470);
  for (const [x, y, r] of [[150, 520, 120], [360, 560, 130], [520, 520, 100]]) {
    const pool = g.createRadialGradient(x, y, 6, x, y, r);
    pool.addColorStop(0, 'rgba(255,205,130,0.20)');
    pool.addColorStop(1, 'rgba(255,205,130,0)');
    g.fillStyle = pool;
    ellipse(g, x, y, r, r * 0.36, g.fillStyle);
  }
  ringTossStall(g, lying);
  satayStall(g, lying);
  cottonCandy(g, lying);
  balloonSeller(g, lying);
  odongOdong(g, lying);
  // Lamp post right.
  line(g, 552, 614, 552, 404, 7, '#22383e');
  const lit = !lying.has('lamp-pasar');
  if (lit) {
    const glow = g.createRadialGradient(552, 392, 2, 552, 392, 52);
    glow.addColorStop(0, 'rgba(255,224,150,0.65)');
    glow.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = glow;
    circle(g, 552, 392, 52);
  }
  fillRR(g, 537, 372, 30, 38, 7, '#22383e');
  fillRR(g, 542, 378, 20, 26, 5, lit ? '#ffe9a8' : '#4d4455');
}

function ringTossStall(g, lying) {
  const x = 330;
  fillRR(g, x - 78, 420, 156, 74, 8, '#5e3a63');
  fillRR(g, x - 86, 406, 172, 18, 7, '#8a5a33');
  // Striped canopy.
  for (let i = 0; i < 6; i++) {
    g.fillStyle = i % 2 ? '#fdf3d8' : '#c73e5a';
    g.beginPath();
    g.moveTo(x - 92 + i * 31, 406);
    g.lineTo(x - 62 + i * 31, 406);
    g.lineTo(x - 40 + i * 24, 352);
    g.lineTo(x - 64 + i * 24, 352);
    g.closePath();
    g.fill();
  }
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 19px Georgia, serif';
  g.fillText('LEMPAR GELANG', x, 458);
  // Prize bottles and the big doll.
  for (let i = 0; i < 4; i++) {
    const bx = x - 58 + i * 30;
    fillRR(g, bx - 8, 372, 16, 34, 5, ['#37a06f', '#5ab0e8', '#f2b33d', '#e87ab0'][i]);
    fillRR(g, bx - 4, 360, 8, 14, 3, '#fdf3d8');
  }
  if (!lying.has('prize-doll')) {
    ellipse(g, x + 58, 392, 17, 20, '#e87ab0');
    g.fillStyle = '#f6c8dc';
    circle(g, x + 58, 364, 14);
    circle(g, x + 46, 352, 7);
    circle(g, x + 70, 352, 7);
    g.fillStyle = '#5e2440';
    circle(g, x + 53, 362, 2.6);
    circle(g, x + 63, 362, 2.6);
    ellipse(g, x + 58, 370, 5, 3.6, '#5e2440');
  }
  // Rings waiting on the counter.
  ring(g, x - 40, 500, 13, 5, '#ffd166');
  ring(g, x - 6, 504, 13, 5, '#7fe0d4');
  ring(g, x + 28, 500, 13, 5, '#e87ab0');
}

function satayStall(g, lying) {
  const x = 250;
  fillRR(g, x - 52, 512, 104, 52, 8, '#4a3520');
  fillRR(g, x - 58, 500, 116, 15, 6, '#8a5a33');
  // Grill with skewers.
  fillRR(g, x - 40, 484, 80, 18, 5, '#22383e');
  for (let i = 0; i < 6; i++) {
    const sx = x - 32 + i * 13;
    line(g, sx, 502, sx + 4, 462, 2.6, '#e8cf8f');
    for (let j = 0; j < 3; j++) {
      ellipse(g, sx + 3 - j, 478 - j * 8, 6, 5, j % 2 ? '#a34a2e' : '#c96f4a');
    }
  }
  g.fillStyle = '#ff9a3c';
  for (let i = 0; i < 5; i++) ellipse(g, x - 28 + i * 14, 492, 6, 4, '#ff9a3c');
  if (!lying.has('satay-smoke')) {
    g.strokeStyle = 'rgba(240,235,250,0.75)';
    g.lineWidth = 4;
    g.lineCap = 'round';
    for (const dx of [-18, 2, 20]) {
      g.beginPath();
      g.moveTo(x + dx, 452);
      g.quadraticCurveTo(x + dx - 12, 428, x + dx + 4, 402);
      g.stroke();
    }
  }
  // Fan in the seller's hand.
  person(g, x - 76, 612, 0.98, { skin: '#8a5a33', shirt: '#f2b33d', pants: '#274156', hat: 'cap', hatColor: '#c73e5a' });
  g.fillStyle = '#b98a4e';
  g.beginPath();
  g.moveTo(x - 52, 548);
  g.lineTo(x - 30, 522);
  g.lineTo(x - 14, 540);
  g.lineTo(x - 40, 560);
  g.closePath();
  g.fill();
}

function cottonCandy(g, lying) {
  const x = 108;
  fillRR(g, x - 44, 528, 88, 62, 9, '#0f6b6e');
  fillRR(g, x - 50, 514, 100, 17, 7, '#f2b33d');
  ellipse(g, x, 500, 34, 17, '#c7d8d8');
  ellipse(g, x, 496, 28, 12, '#8fa5a8');
  // Floss clouds on sticks.
  const floss = lying.has('cotton-candy') ? '#7fe0d4' : '#f2a7c8';
  for (const [dx, dy, r] of [[-26, 452, 24], [4, 436, 28], [32, 456, 22]]) {
    line(g, x + dx, 500, x + dx, dy + r - 6, 3.5, '#e8cf8f');
    g.fillStyle = floss;
    circle(g, x + dx, dy, r);
    circle(g, x + dx - r * 0.5, dy + r * 0.3, r * 0.62);
    circle(g, x + dx + r * 0.5, dy + r * 0.3, r * 0.62);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    circle(g, x + dx - r * 0.3, dy - r * 0.35, r * 0.34);
  }
  person(g, x - 66, 612, 0.95, { skin: '#a9713f', shirt: '#e87ab0', skirt: '#7a3b4f', hat: 'scarf', hatColor: '#fdf3d8' });
  for (const wx of [x - 28, x + 28]) {
    g.fillStyle = '#171331';
    circle(g, wx, 596, 12);
    g.fillStyle = '#9fc4c4';
    circle(g, wx, 596, 4.5);
  }
}

function balloonSeller(g, lying) {
  const x = 452;
  person(g, x, 612, 1.0, { skin: '#8a5a33', shirt: '#37a06f', pants: '#274156', hat: 'cap', hatColor: '#f2b33d', armUp: true });
  const count = lying.has('balloon-count') ? 5 : 6;
  const balloons = [
    [-38, 196, '#e4572e'], [0, 168, '#f2b33d'], [38, 192, '#0f8a8e'],
    [-20, 238, '#e87ab0'], [24, 240, '#5ab0e8'], [2, 282, '#c73e5a'],
  ];
  for (let i = 0; i < count; i++) {
    const [dx, by, color] = balloons[i];
    g.strokeStyle = 'rgba(240,235,250,0.75)';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x + 24, 536);
    g.quadraticCurveTo(x + dx * 0.6, (by + 536) / 2, x + dx, by + 34);
    g.stroke();
    ellipse(g, x + dx, by, 27, 33, color);
    ellipse(g, x + dx - 9, by - 12, 9, 13, 'rgba(255,255,255,0.55)');
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(x + dx - 5, by + 32);
    g.lineTo(x + dx + 5, by + 32);
    g.lineTo(x + dx, by + 40);
    g.closePath();
    g.fill();
  }
}

function odongOdong(g, lying) {
  const x = 478;
  // Little merry-go-round platform with one proud horse.
  ellipse(g, x, 596, 86, 17, '#5e3a63');
  ellipse(g, x, 590, 86, 16, '#7a4a7e');
  line(g, x, 590, x, 486, 8, '#c7d8d8');
  g.fillStyle = '#c73e5a';
  g.beginPath();
  g.moveTo(x - 72, 502);
  g.quadraticCurveTo(x, 446, x + 72, 502);
  g.closePath();
  g.fill();
  g.fillStyle = '#fdf3d8';
  for (let i = 0; i < 5; i++) circle(g, x - 52 + i * 26, 496 - Math.abs(i - 2) * -6, 5);
  const horse = lying.has('horse-color') ? '#5ab0e8' : '#f6e7c8';
  line(g, x, 502, x, 584, 5, '#f2b33d');
  ellipse(g, x, 548, 40, 21, horse);
  ellipse(g, x + 40, 524, 17, 12, horse);
  g.fillStyle = horse;
  g.beginPath();
  g.moveTo(x + 28, 540);
  g.lineTo(x + 44, 512);
  g.lineTo(x + 56, 522);
  g.lineTo(x + 42, 546);
  g.closePath();
  g.fill();
  g.fillStyle = '#c73e5a';
  for (let i = 0; i < 4; i++) ellipse(g, x + 30 + i * 5, 518 + i * 7, 7, 10, '#c73e5a');
  fillRR(g, x - 16, 528, 32, 15, 6, '#c73e5a');
  for (const [dx, dy] of [[-28, 580], [-10, 586], [18, 586], [34, 578]]) {
    line(g, x + dx, 562, x + dx + (dx < 0 ? -6 : 6), dy, 8, horse);
  }
  g.strokeStyle = '#c73e5a';
  g.lineWidth = 7;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 40, 542);
  g.quadraticCurveTo(x - 58, 556, x - 52, 578);
  g.stroke();
  g.fillStyle = '#241a12';
  circle(g, x + 46, 520, 3);
}

function crowd(g, lying) {
  person(g, 386, 614, 0.74, {
    skin: '#c98a5a', shirt: '#f2b33d', pants: '#c73e5a',
    hat: 'cap', hatColor: lying.has('kid-hat') ? '#0f8a8e' : '#e4572e', armUp: true,
  });
  person(g, 338, 614, 1.0, { skin: '#a9713f', shirt: '#5ab0e8', skirt: '#33555e', hat: 'scarf', hatColor: '#e87ab0' });
  if (!lying.has('cat-pasar')) cat(g, 196, 612, 0.9, '#2e2a33');
  potPlant(g, 44, 614, 0.85, '#e87ab0', 4);
  crate(g, 560, 614, 0.8, '#8a5a33');
}
