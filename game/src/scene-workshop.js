// scene-workshop.js — "Bengkel Becak" and the finale "Dermaga Senja", the
// hardest hunt of the album, where fifteen details lie at once.

import {
  SCENE_W, SCENE_H, sky, sunDisc, circle, ring, ellipse, rr, fillRR, line,
  shadow, cloud, bird, perchedBird, person, cat, crate, potPlant, water,
  hangingLamp,
} from './paint-kit.js';

export const bengkelScene = {
  id: 'bengkel-becak',
  title: 'Bengkel Becak',
  subtitle: 'Roda besar menunggu tambalan',
  elements: [
    'langit sore', 'atap seng', 'papan bengkel', 'tembok bata', 'jendela',
    'becak besar', 'roda becak', 'jari-jari', 'jok penumpang', 'kanopi becak',
    'lampu becak', 'bel becak', 'pedal', 'rantai', 'setang', 'montir',
    'kunci pas', 'kotak perkakas', 'papan perkakas', 'obeng', 'tang', 'palu',
    'tumpukan ban', 'ban dalam', 'pompa', 'ember oli', 'kaleng cat',
    'kuas cat', 'poster ban', 'kucing', 'pot bunga', 'helm gantung',
    'lampu kerja', 'lantai semen', 'genangan oli', 'baut', 'papan harga',
    'sadel', 'spakbor', 'awan sore',
  ],
  diffs: [
    { id: 'becak-lamp', x: 168, y: 330, r: 50, kind: 'muncul', label: 'Lampu becak padam' },
    { id: 'sign-bengkel', x: 300, y: 120, r: 58, kind: 'teks', label: 'Papan bengkel berubah' },
    { id: 'tool-missing', x: 496, y: 388, r: 48, kind: 'hilang', label: 'Perkakas hilang dari dinding' },
    { id: 'tyre-count', x: 86, y: 520, r: 54, kind: 'jumlah', label: 'Ban berkurang satu' },
    { id: 'canopy-color', x: 330, y: 300, r: 58, kind: 'warna', label: 'Kanopi becak berganti' },
    { id: 'mechanic-shirt', x: 470, y: 520, r: 52, kind: 'warna', label: 'Baju montir berubah' },
    { id: 'poster-bengkel', x: 96, y: 260, r: 48, kind: 'teks', label: 'Poster berubah' },
    { id: 'cat-bengkel', x: 556, y: 590, r: 46, kind: 'hilang', label: 'Kucing bengkel hilang' },
    { id: 'bell-becak', x: 216, y: 392, r: 44, kind: 'warna', label: 'Bel becak berganti' },
    { id: 'price-board', x: 534, y: 491, r: 48, kind: 'teks', label: 'Harga servis berubah' },
    { id: 'helmet-bengkel', x: 150, y: 440, r: 48, kind: 'muncul', label: 'Helm gantung muncul' },
    { id: 'paint-can', x: 386, y: 586, r: 46, kind: 'warna', label: 'Kaleng cat berganti' },
  ],
  paint(g, lying) {
    sky(g, '#7ab8c8', '#c8e0d0', '#f2d8a8', 260);
    cloud(g, 110, 70, 0.7, 'rgba(255,252,240,0.95)', 'rgba(120,160,160,0.35)');
    cloud(g, 500, 56, 0.6, 'rgba(255,252,240,0.9)', 'rgba(120,160,160,0.3)');
    workshopShell(g, lying);
    toolWall(g, lying);
    posterBengkel(g, lying);
    becak(g, lying);
    tyres(g, lying);
    mechanic(g, lying);
    floorProps(g, lying);
  },
};

function workshopShell(g, lying) {
  // Brick wall and corrugated roof.
  fillRR(g, 28, 196, 544, 330, 8, '#a86a4e');
  g.fillStyle = 'rgba(70,36,22,0.35)';
  for (let y = 222; y < 520; y += 26) g.fillRect(28, y, 544, 3);
  for (let row = 0; row < 12; row++) {
    for (let x = 60 + (row % 2) * 30; x < 560; x += 60) {
      g.fillRect(x, 200 + row * 26, 3, 22);
    }
  }
  const roof = g.createLinearGradient(0, 130, 0, 204);
  roof.addColorStop(0, '#5e7a80');
  roof.addColorStop(1, '#47636a');
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(8, 204);
  g.lineTo(64, 136);
  g.lineTo(536, 136);
  g.lineTo(592, 204);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(20,40,46,0.45)';
  g.lineWidth = 3;
  for (let x = 70; x < 550; x += 32) line(g, x, 142, x - 14, 200, 3, 'rgba(20,40,46,0.4)');
  // Name board.
  fillRR(g, 168, 92, 264, 54, 12, '#fdf3d8');
  g.strokeStyle = '#0f6b6e';
  g.lineWidth = 4;
  rr(g, 168, 92, 264, 54, 12);
  g.stroke();
  g.fillStyle = '#0a4a52';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 30px Georgia, serif';
  g.fillText(lying.has('sign-bengkel') ? 'BENGKEL BECAK!' : 'BENGKEL BECAK', 300, 120);
  // Window with warm light and a hanging work lamp.
  fillRR(g, 420, 226, 96, 84, 8, '#5f3d22');
  fillRR(g, 428, 234, 80, 68, 5, '#ffd98a');
  line(g, 468, 234, 468, 302, 5, '#5f3d22');
  line(g, 428, 268, 508, 268, 5, '#5f3d22');
  hangingLamp(g, 300, 262, 1.0, true, '#33555e');
  // Floor.
  const floor = g.createLinearGradient(0, 520, 0, SCENE_H);
  floor.addColorStop(0, '#8a7a68');
  floor.addColorStop(1, '#66584a');
  g.fillStyle = floor;
  g.fillRect(0, 520, SCENE_W, SCENE_H - 520);
  ellipse(g, 250, 586, 66, 13, 'rgba(30,26,24,0.45)');
  ellipse(g, 250, 583, 40, 8, 'rgba(120,140,150,0.35)');
}

function toolWall(g, lying) {
  // Pegboard with hanging tools on the right wall.
  fillRR(g, 404, 330, 150, 120, 9, '#7a5a35');
  g.fillStyle = 'rgba(50,32,14,0.55)';
  for (let x = 420; x < 545; x += 18) {
    for (let y = 346; y < 440; y += 18) circle(g, x, y, 2.2);
  }
  wrench(g, 436, 392, '#c7d8d8');
  screwdriver(g, 466, 394, '#e4572e');
  if (!lying.has('tool-missing')) hammer(g, 496, 390);
  pliers(g, 526, 394);
  // Price board below the pegboard.
  fillRR(g, 478, 392, 0, 0, 0, '#000');
  fillRR(g, 482, 458, 104, 66, 8, '#22383e');
  g.fillStyle = '#f2b33d';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 16px Georgia, serif';
  g.fillText('SERVIS', 534, 476);
  g.fillStyle = '#fdf3d8';
  g.font = '700 15px Georgia, serif';
  g.fillText(lying.has('price-board') ? 'TAMBAL 15rb' : 'TAMBAL 10rb', 534, 500);
}

function wrench(g, x, y, color) {
  line(g, x, y - 34, x, y + 30, 8, color);
  ring(g, x, y - 40, 11, 7, color);
  g.fillStyle = '#7a5a35';
  g.beginPath();
  g.moveTo(x, y - 52);
  g.lineTo(x + 12, y - 44);
  g.lineTo(x + 2, y - 34);
  g.closePath();
  g.fill();
}

function screwdriver(g, x, y, handle) {
  fillRR(g, x - 7, y - 44, 14, 34, 6, handle);
  line(g, x, y - 10, x, y + 32, 5, '#c7d8d8');
  line(g, x - 4, y + 32, x + 4, y + 32, 4, '#8fa5a8');
}

function hammer(g, x, y) {
  line(g, x, y - 30, x, y + 36, 8, '#b98a4e');
  fillRR(g, x - 20, y - 46, 40, 18, 5, '#5e7378');
  fillRR(g, x - 20, y - 46, 12, 18, 5, '#47636a');
}

function pliers(g, x, y) {
  line(g, x - 4, y - 40, x - 12, y + 34, 7, '#c73e5a');
  line(g, x + 4, y - 40, x + 12, y + 34, 7, '#c73e5a');
  g.fillStyle = '#c7d8d8';
  g.beginPath();
  g.moveTo(x - 9, y - 40);
  g.lineTo(x, y - 58);
  g.lineTo(x + 9, y - 40);
  g.lineTo(x, y - 30);
  g.closePath();
  g.fill();
  g.fillStyle = '#5e7378';
  circle(g, x, y - 38, 4.5);
}

function posterBengkel(g, lying) {
  fillRR(g, 62, 222, 68, 88, 5, '#f6e7c8');
  g.fillStyle = '#b5502e';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 16px Georgia, serif';
  g.fillText(lying.has('poster-bengkel') ? 'BAN' : 'BAN', 96, 242);
  g.fillText(lying.has('poster-bengkel') ? 'KUAT!' : 'BARU!', 96, 262);
  ring(g, 96, 288, 15, 8, '#33555e');
  g.fillStyle = '#f6e7c8';
  circle(g, 96, 288, 5);
}

function becak(g, lying) {
  const x = 320;
  shadow(g, x, 596, 190, 22);
  // Passenger canopy: the great curved hood.
  const canopy = lying.has('canopy-color') ? '#0f8a8e' : '#c73e5a';
  const canopyShade = lying.has('canopy-color') ? '#0a5f63' : '#9c2e46';
  g.fillStyle = canopy;
  g.beginPath();
  g.moveTo(x - 92, 420);
  g.quadraticCurveTo(x - 96, 268, x + 8, 252);
  g.quadraticCurveTo(x + 104, 268, x + 100, 420);
  g.quadraticCurveTo(x + 50, 392, x, 394);
  g.quadraticCurveTo(x - 52, 392, x - 92, 420);
  g.closePath();
  g.fill();
  g.fillStyle = canopyShade;
  for (let i = 0; i < 4; i++) {
    g.beginPath();
    g.moveTo(x + 4, 254);
    g.quadraticCurveTo(x - 70 + i * 48, 320, x - 78 + i * 52, 414);
    g.lineTo(x - 52 + i * 52, 406);
    g.quadraticCurveTo(x - 44 + i * 48, 322, x + 16, 258);
    g.closePath();
    g.globalAlpha = 0.5;
    g.fill();
    g.globalAlpha = 1;
  }
  g.strokeStyle = 'rgba(255,240,210,0.65)';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(x - 92, 420);
  g.quadraticCurveTo(x - 40, 394, x, 394);
  g.quadraticCurveTo(x + 50, 392, x + 100, 420);
  g.stroke();
  // Bench seat with cushions.
  fillRR(g, x - 78, 424, 156, 34, 12, '#7a3b4f');
  fillRR(g, x - 78, 424, 156, 13, 6, 'rgba(255,240,210,0.3)');
  fillRR(g, x - 70, 458, 140, 30, 9, '#5e2c3c');
  line(g, x, 428, x, 454, 4, 'rgba(0,0,0,0.25)');
  // Body frame down to the wheels.
  line(g, x - 66, 488, x - 118, 560, 9, '#0f6b6e');
  line(g, x + 66, 488, x + 118, 560, 9, '#0f6b6e');
  line(g, x - 118, 560, x + 118, 560, 8, '#0f6b6e');
  // Two passenger wheels.
  wheel(g, x - 122, 548, 46);
  wheel(g, x + 122, 548, 46);
  // Driver saddle, handlebar and the front of the bicycle half.
  line(g, x, 488, x - 150, 470, 8, '#0f6b6e');
  fillRR(g, x - 176, 448, 44, 13, 6, '#4a3520');
  line(g, x - 154, 452, x - 150, 486, 7, '#33555e');
  line(g, x - 150, 470, x - 196, 430, 7, '#0f6b6e');
  line(g, x - 196, 430, x - 188, 406, 6, '#33555e');
  line(g, x - 208, 402, x - 172, 398, 6, '#33555e');
  // Bell on the handlebar.
  g.fillStyle = lying.has('bell-becak') ? '#e4572e' : '#f2b33d';
  g.beginPath();
  g.arc(x - 104, 392, 11, Math.PI, 0);
  g.fill();
  fillRR(g, x - 116, 390, 24, 5, 2.5, '#8a5a33');
  // Headlamp on its stalk.
  line(g, x - 196, 430, x - 168, 368, 6, '#33555e');
  const lit = !lying.has('becak-lamp');
  if (lit) {
    const glow = g.createRadialGradient(x - 162, 352, 2, x - 162, 352, 52);
    glow.addColorStop(0, 'rgba(255,224,150,0.75)');
    glow.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = glow;
    circle(g, x - 162, 352, 52);
  }
  g.fillStyle = '#22383e';
  circle(g, x - 162, 352, 19);
  g.fillStyle = lit ? '#ffe9a8' : '#4d6a72';
  circle(g, x - 162, 352, 13);
  g.fillStyle = 'rgba(255,255,255,0.85)';
  circle(g, x - 167, 347, 4.5);
  // Chain and pedals.
  ring(g, x - 96, 540, 17, 5, '#33555e');
  line(g, x - 96, 540, x - 76, 562, 6, '#33555e');
  fillRR(g, x - 88, 560, 26, 8, 3, '#22383e');
  line(g, x - 96, 532, x - 122, 548, 3.5, 'rgba(30,40,44,0.8)');
  // Hanging helmet on the canopy edge (only on the lying twin).
  if (lying.has('helmet-bengkel')) {
    line(g, x - 170, 420, x - 170, 436, 3.5, '#5f3d22');
    g.fillStyle = '#e4572e';
    g.beginPath();
    g.arc(x - 170, 452, 21, Math.PI, 0);
    g.lineTo(x - 149, 458);
    g.lineTo(x - 191, 458);
    g.closePath();
    g.fill();
    fillRR(g, x - 193, 454, 46, 7, 3, 'rgba(0,0,0,0.25)');
  }
}

function wheel(g, x, y, r) {
  ring(g, x, y, r, 9, '#22383e');
  ring(g, x, y, r - 9, 3, 'rgba(200,220,220,0.75)');
  g.strokeStyle = 'rgba(200,220,220,0.65)';
  g.lineWidth = 2.4;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    line(g, x, y, x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), 2.4, 'rgba(200,220,220,0.6)');
  }
  g.fillStyle = '#f2b33d';
  circle(g, x, y, 8);
  // Mudguard arc.
  g.strokeStyle = '#0f6b6e';
  g.lineWidth = 8;
  g.beginPath();
  g.arc(x, y, r + 9, Math.PI * 1.08, Math.PI * 1.92);
  g.stroke();
}

function tyres(g, lying) {
  const count = lying.has('tyre-count') ? 3 : 4;
  for (let i = 0; i < count; i++) {
    const y = 592 - i * 30;
    ellipse(g, 86, y, 52, 17, '#22383e');
    ellipse(g, 86, y - 4, 52, 15, '#2e454e');
    ellipse(g, 86, y - 5, 28, 8, '#171f24');
    g.strokeStyle = 'rgba(200,220,220,0.35)';
    g.lineWidth = 2.5;
    g.beginPath();
    g.ellipse(86, y - 4, 44, 12, 0, Math.PI * 1.05, Math.PI * 1.6);
    g.stroke();
  }
  // Inner tube hanging on a nail.
  ring(g, 176, 300, 30, 11, '#33555e');
  ring(g, 176, 300, 30, 4, 'rgba(200,220,220,0.4)');
  line(g, 176, 262, 176, 272, 5, '#5f3d22');
}

function mechanic(g, lying) {
  const x = 470;
  // Crouching mechanic with a wrench at the right wheel.
  shadow(g, x, 612, 46);
  person(g, x, 614, 1.02, {
    skin: '#8a5a33',
    shirt: lying.has('mechanic-shirt') ? '#c73e5a' : '#274156',
    pants: '#4a3520',
    hat: 'cap',
    hatColor: '#f2b33d',
    flip: true,
  });
  wrench(g, x - 34, 566, '#c7d8d8');
  // Toolbox at his feet.
  fillRR(g, x + 34, 578, 62, 34, 7, '#b5502e');
  fillRR(g, x + 34, 578, 62, 11, 5, 'rgba(255,240,210,0.35)');
  g.strokeStyle = '#5f3120';
  g.lineWidth = 5;
  g.beginPath();
  g.moveTo(x + 50, 578);
  g.quadraticCurveTo(x + 65, 558, x + 80, 578);
  g.stroke();
  fillRR(g, x + 58, 590, 14, 12, 3, '#f2b33d');
}

function floorProps(g, lying) {
  // Pump, oil bucket, paint can and scattered bolts.
  line(g, 150, 612, 150, 540, 7, '#c73e5a');
  line(g, 128, 540, 172, 540, 7, '#5f3d22');
  fillRR(g, 132, 606, 36, 9, 4, '#33555e');
  g.strokeStyle = 'rgba(30,40,44,0.8)';
  g.lineWidth = 3.5;
  g.beginPath();
  g.moveTo(150, 596);
  g.quadraticCurveTo(186, 610, 214, 596);
  g.stroke();
  fillRR(g, 300, 580, 34, 32, 5, '#33555e');
  ellipse(g, 317, 580, 17, 6, '#241f1c');
  fillRR(g, 368, 572, 36, 40, 5, '#c7d8d8');
  fillRR(g, 368, 584, 36, 18, 3, lying.has('paint-can') ? '#0f8a8e' : '#e4572e');
  ellipse(g, 386, 572, 18, 6, lying.has('paint-can') ? '#0f8a8e' : '#e4572e');
  line(g, 404, 586, 428, 566, 6, '#b98a4e');
  fillRR(g, 424, 556, 16, 14, 3, lying.has('paint-can') ? '#0f8a8e' : '#e4572e');
  g.fillStyle = '#8fa5a8';
  for (const [x, y] of [[452, 606], [470, 614], [436, 614], [262, 612]]) {
    circle(g, x, y, 4.5);
  }
  if (!lying.has('cat-bengkel')) cat(g, 556, 612, 0.92, '#8a5a33', -1);
  potPlant(g, 40, 614, 0.85, '#e4572e', 3);
}

export const dermagaScene = {
  id: 'dermaga-senja',
  title: 'Dermaga Senja',
  subtitle: 'Hunt terakhir sebelum lampu menyala',
  elements: [
    'langit jingga', 'matahari tenggelam', 'awan senja', 'laut senja',
    'jalan cahaya', 'mercusuar raksasa', 'garis mercusuar', 'lampu mercusuar',
    'sinar mercusuar', 'galeri', 'pintu mercusuar', 'jendela atas',
    'jendela tengah', 'jendela bawah', 'karang', 'dermaga kayu',
    'tiang dermaga', 'lentera', 'perahu layar', 'layar', 'nelayan',
    'peti dermaga', 'gulungan tali', 'pelampung', 'camar', 'camar di tiang',
    'penjaga', 'anak dermaga', 'kucing', 'pot bunga', 'papan dermaga',
    'bendera', 'ember', 'teleskop koin', 'bintang pertama', 'nama perahu',
    'lambung perahu', 'tiang layar', 'papan lantai', 'bayangan senja',
  ],
  diffs: [
    { id: 'lighthouse-stripe', x: 140, y: 300, r: 62, kind: 'warna', label: 'Garis mercusuar berganti' },
    { id: 'beam-direction', x: 300, y: 130, r: 66, kind: 'arah', label: 'Sinar mercusuar berbalik' },
    { id: 'window-top', x: 140, y: 238, r: 44, kind: 'muncul', label: 'Jendela atas padam' },
    { id: 'window-low', x: 140, y: 372, r: 44, kind: 'muncul', label: 'Jendela bawah menyala' },
    { id: 'flag-dermaga', x: 140, y: 74, r: 44, kind: 'warna', label: 'Bendera mercusuar berganti' },
    { id: 'sail-dermaga', x: 452, y: 300, r: 60, kind: 'pola', label: 'Layar perahu berubah' },
    { id: 'gull-dermaga', x: 470, y: 108, r: 52, kind: 'jumlah', label: 'Camar kurang satu' },
    { id: 'boat-name-dermaga', x: 452, y: 428, r: 54, kind: 'teks', label: 'Nama perahu berubah' },
    { id: 'lantern-dermaga', x: 550, y: 488, r: 46, kind: 'muncul', label: 'Lentera dermaga padam' },
    { id: 'crate-dermaga', x: 330, y: 566, r: 52, kind: 'hilang', label: 'Peti dermaga hilang' },
    { id: 'rope-dermaga', x: 226, y: 590, r: 46, kind: 'hilang', label: 'Gulungan tali hilang' },
    { id: 'cat-dermaga', x: 420, y: 596, r: 46, kind: 'hilang', label: 'Kucing dermaga hilang' },
    { id: 'keeper-hat', x: 232, y: 520, r: 48, kind: 'warna', label: 'Topi penjaga berganti' },
    { id: 'sign-dermaga', x: 512, y: 541, r: 50, kind: 'teks', label: 'Papan dermaga berubah' },
    { id: 'star-dermaga', x: 330, y: 64, r: 46, kind: 'muncul', label: 'Bintang pertama muncul' },
  ],
  paint(g, lying) {
    sky(g, '#2e2a5e', '#8a4a63', '#f28c4a', 430);
    if (lying.has('star-dermaga')) {
      g.fillStyle = '#fff6d8';
      circle(g, 330, 64, 4.5);
      line(g, 318, 64, 342, 64, 2.2, 'rgba(255,246,216,0.85)');
      line(g, 330, 52, 330, 76, 2.2, 'rgba(255,246,216,0.85)');
    }
    cloud(g, 330, 120, 0.9, 'rgba(255,205,180,0.8)', 'rgba(110,80,130,0.4)');
    cloud(g, 96, 170, 0.65, 'rgba(255,205,180,0.7)', 'rgba(110,80,130,0.35)');
    sunDisc(g, 452, 420, 46, '#ffd9a0', 'rgba(255,140,70,0.4)');
    water(g, 428, '#3a3a6e', 'rgba(255,190,130,0.6)');
    sunColumn(g);
    giantLighthouse(g, lying);
    sailBoat(g, lying);
    gullsSenja(g, lying);
    pierSenja(g, lying);
  },
};

function sunColumn(g) {
  for (let i = 0; i < 9; i++) {
    const y = 438 + i * 12;
    const w = 30 + i * 10;
    g.fillStyle = `rgba(255,190,120,${0.55 - i * 0.05})`;
    fillRR(g, 452 - w / 2 + ((i * 41) % 19) - 9, y, w, 5.5, 2.5, g.fillStyle);
  }
}

function giantLighthouse(g, lying) {
  const x = 140;
  // Beam first, behind the tower: it sweeps right, or left on the lying pier.
  const dir = lying.has('beam-direction') ? -1 : 1;
  const beamGrad = g.createLinearGradient(x, 128, x + dir * 430, 90);
  beamGrad.addColorStop(0, 'rgba(255,240,190,0.55)');
  beamGrad.addColorStop(1, 'rgba(255,240,190,0)');
  g.fillStyle = beamGrad;
  g.beginPath();
  g.moveTo(x, 112);
  g.lineTo(x + dir * 440, 52);
  g.lineTo(x + dir * 440, 168);
  g.lineTo(x, 146);
  g.closePath();
  g.fill();
  // Rocks.
  ellipse(g, x, 500, 118, 30, '#2e2a4e');
  ellipse(g, x - 52, 488, 62, 24, '#3a3560');
  ellipse(g, x + 58, 492, 56, 20, '#241f42');
  ellipse(g, x - 20, 478, 44, 16, '#4d4470');
  // Tapered striped tower: the giant of this panel.
  const stripes = lying.has('lighthouse-stripe')
    ? ['#0f8a8e', '#fdf3d8', '#0f8a8e', '#fdf3d8', '#0f8a8e']
    : ['#c73e5a', '#fdf3d8', '#c73e5a', '#fdf3d8', '#c73e5a'];
  for (let i = 0; i < 5; i++) {
    const wTop = 64 - i * 5;
    const wBot = 69 - i * 5;
    const yBot = 492 - i * 62;
    const yTop = yBot - 62;
    g.fillStyle = stripes[i];
    g.beginPath();
    g.moveTo(x - wBot / 2, yBot);
    g.lineTo(x - wTop / 2, yTop);
    g.lineTo(x + wTop / 2, yTop);
    g.lineTo(x + wBot / 2, yBot);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.beginPath();
    g.moveTo(x + wTop * 0.18, yTop);
    g.lineTo(x + wTop / 2, yTop);
    g.lineTo(x + wBot / 2, yBot);
    g.lineTo(x + wBot * 0.18, yBot);
    g.closePath();
    g.fill();
  }
  // Windows down the tower.
  towerWindow(g, x, 238, !lying.has('window-top'));
  towerWindow(g, x, 306, true);
  towerWindow(g, x, 372, lying.has('window-low'));
  // Door.
  fillRR(g, x - 15, 438, 30, 54, 13, '#4a2a3a');
  g.fillStyle = '#ffd166';
  circle(g, x + 8, 466, 3.4);
  // Gallery, lamp room and cap.
  fillRR(g, x - 46, 168, 92, 14, 6, '#241f42');
  for (let i = 0; i < 7; i++) line(g, x - 40 + i * 13.5, 168, x - 40 + i * 13.5, 150, 3.5, '#241f42');
  line(g, x - 44, 150, x + 44, 150, 4, '#241f42');
  const lampGlow = g.createRadialGradient(x, 128, 2, x, 128, 64);
  lampGlow.addColorStop(0, 'rgba(255,240,190,0.9)');
  lampGlow.addColorStop(1, 'rgba(255,240,190,0)');
  g.fillStyle = lampGlow;
  circle(g, x, 128, 64);
  fillRR(g, x - 24, 104, 48, 48, 7, '#ffe9a8');
  line(g, x, 104, x, 152, 4, '#241f42');
  line(g, x - 24, 128, x + 24, 128, 4, '#241f42');
  g.fillStyle = '#c73e5a';
  g.beginPath();
  g.moveTo(x - 34, 104);
  g.lineTo(x, 66);
  g.lineTo(x + 34, 104);
  g.closePath();
  g.fill();
  // Flag on the cap.
  line(g, x, 66, x, 44, 4, '#241f42');
  g.fillStyle = lying.has('flag-dermaga') ? '#37a06f' : '#ff7a2e';
  g.beginPath();
  g.moveTo(x, 44);
  g.quadraticCurveTo(x + 24, 48, x + 36, 56);
  g.quadraticCurveTo(x + 20, 62, x, 66);
  g.closePath();
  g.fill();
}

function towerWindow(g, x, y, lit) {
  fillRR(g, x - 12, y - 17, 24, 34, 10, '#241f42');
  fillRR(g, x - 8, y - 13, 16, 26, 7, lit ? '#ffe9a8' : '#3a4a63');
  if (lit) {
    const glow = g.createRadialGradient(x, y, 2, x, y, 34);
    glow.addColorStop(0, 'rgba(255,233,168,0.55)');
    glow.addColorStop(1, 'rgba(255,233,168,0)');
    g.fillStyle = glow;
    circle(g, x, y, 34);
  }
}

function sailBoat(g, lying) {
  const x = 452;
  ellipse(g, x, 462, 118, 11, 'rgba(255,220,180,0.35)');
  line(g, x, 428, x, 196, 7, '#3a2a3a');
  line(g, x, 204, x - 104, 420, 2.5, 'rgba(30,24,50,0.8)');
  line(g, x, 204, x + 108, 414, 2.5, 'rgba(30,24,50,0.8)');
  // Main sail: plain cream, or striped on the lying pier.
  g.save();
  g.beginPath();
  g.moveTo(x + 7, 210);
  g.quadraticCurveTo(x + 104, 312, x + 96, 414);
  g.lineTo(x + 7, 420);
  g.closePath();
  g.clip();
  const grad = g.createLinearGradient(x, 210, x + 110, 420);
  grad.addColorStop(0, '#fff2dc');
  grad.addColorStop(1, '#f0c8a0');
  g.fillStyle = grad;
  g.fillRect(x, 200, 120, 230);
  if (lying.has('sail-dermaga')) {
    g.fillStyle = '#c73e5a';
    g.save();
    g.translate(x, 210);
    g.rotate(0.3);
    g.fillRect(-16, 52, 180, 26);
    g.fillRect(-16, 122, 180, 26);
    g.restore();
  }
  g.restore();
  g.strokeStyle = 'rgba(90,50,40,0.7)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(x + 7, 210);
  g.quadraticCurveTo(x + 104, 312, x + 96, 414);
  g.lineTo(x + 7, 420);
  g.closePath();
  g.stroke();
  // Foresail.
  g.fillStyle = '#f6dfc0';
  g.beginPath();
  g.moveTo(x - 7, 226);
  g.quadraticCurveTo(x - 76, 320, x - 90, 416);
  g.lineTo(x - 7, 420);
  g.closePath();
  g.fill();
  // Hull with its painted name.
  const hull = g.createLinearGradient(0, 414, 0, 462);
  hull.addColorStop(0, '#7a3b4f');
  hull.addColorStop(1, '#4a2436');
  g.fillStyle = hull;
  g.beginPath();
  g.moveTo(x - 116, 412);
  g.quadraticCurveTo(x - 104, 452, x - 60, 458);
  g.lineTo(x + 72, 458);
  g.quadraticCurveTo(x + 112, 448, x + 114, 406);
  g.quadraticCurveTo(x + 40, 430, x - 40, 430);
  g.quadraticCurveTo(x - 92, 428, x - 116, 412);
  g.closePath();
  g.fill();
  g.fillStyle = '#ff9a3c';
  g.beginPath();
  g.moveTo(x - 116, 412);
  g.quadraticCurveTo(x, 434, x + 114, 406);
  g.lineTo(x + 112, 420);
  g.quadraticCurveTo(x, 446, x - 110, 424);
  g.closePath();
  g.fill();
  g.fillStyle = '#fdf3d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 19px Georgia, serif';
  g.fillText(lying.has('boat-name-dermaga') ? 'SENJA PULANG' : 'SENJA DATANG', x, 442);
  person(g, x - 62, 430, 0.85, { skin: '#8a5a33', shirt: '#f2b33d', pants: '#274156', hat: 'cone' });
  // Buoy bobbing nearby.
  ellipse(g, 296, 470, 22, 6, 'rgba(255,220,180,0.35)');
  g.fillStyle = '#e4572e';
  g.beginPath();
  g.moveTo(282, 468);
  g.quadraticCurveTo(284, 444, 296, 440);
  g.quadraticCurveTo(308, 444, 310, 468);
  g.closePath();
  g.fill();
  fillRR(g, 283, 454, 26, 7, 3, '#fdf3d8');
}

function gullsSenja(g, lying) {
  const count = lying.has('gull-dermaga') ? 3 : 4;
  const spots = [[420, 96, 1.05, 0.5], [472, 124, 0.9, -0.3], [520, 92, 1.0, 0.7], [456, 62, 0.85, 0.2]];
  for (let i = 0; i < count; i++) {
    bird(g, spots[i][0], spots[i][1], spots[i][2], '#2e2a4e', spots[i][3]);
  }
}

function pierSenja(g, lying) {
  const deck = g.createLinearGradient(0, 512, 0, SCENE_H);
  deck.addColorStop(0, '#6e4630');
  deck.addColorStop(1, '#4a2e20');
  g.fillStyle = deck;
  g.fillRect(0, 516, SCENE_W, SCENE_H - 516);
  g.strokeStyle = 'rgba(30,16,8,0.55)';
  g.lineWidth = 3;
  for (let x = 0; x <= SCENE_W; x += 58) line(g, x, 516, x - 10, SCENE_H, 3, 'rgba(30,16,8,0.45)');
  line(g, 0, 556, SCENE_W, 556, 3, 'rgba(30,16,8,0.4)');
  line(g, 0, 592, SCENE_W, 592, 3, 'rgba(30,16,8,0.4)');
  fillRR(g, 0, 506, SCENE_W, 12, 4, '#8a5a33');
  for (const px of [48, 238, 428]) {
    fillRR(g, px, 484, 15, 38, 5, '#3a2a3a');
    fillRR(g, px - 3, 478, 21, 11, 5, '#5e3a4a');
  }
  perchedBird(g, 55, 466, 0.95, '#e8eef0', '#ffffff');
  // Keeper and child watching the boat come in.
  person(g, 232, 614, 1.04, {
    skin: '#a9713f', shirt: '#274156', pants: '#22383e',
    hat: 'cap', hatColor: lying.has('keeper-hat') ? '#e4572e' : '#f2b33d',
  });
  person(g, 282, 614, 0.72, { skin: '#c98a5a', shirt: '#37a06f', pants: '#c73e5a', hat: 'bun', armUp: true });
  if (!lying.has('rope-dermaga')) {
    ring(g, 226, 598, 23, 7, '#b98a4e');
    ring(g, 226, 598, 13, 6, '#a9743f');
    ring(g, 226, 598, 5.5, 5, '#8a5a33');
  }
  crate(g, 330, 614, 1.0, '#a9743f');
  if (!lying.has('crate-dermaga')) crate(g, 330, 574, 0.88, '#b98a4e');
  if (!lying.has('cat-dermaga')) cat(g, 420, 612, 0.95, '#2e2a33');
  // Coin telescope.
  line(g, 470, 614, 478, 556, 8, '#33555e');
  g.save();
  g.translate(482, 548);
  g.rotate(-0.5);
  fillRR(g, -34, -9, 68, 18, 8, '#b98a4e');
  fillRR(g, 22, -11, 16, 22, 5, '#8a6a35');
  fillRR(g, -42, -7, 12, 14, 4, '#5e7378');
  g.restore();
  // Pier sign and lantern.
  line(g, 520, 614, 520, 552, 7, '#3a2a3a');
  fillRR(g, 462, 522, 116, 38, 8, '#fdf3d8');
  g.strokeStyle = '#7a3b4f';
  g.lineWidth = 3.5;
  rr(g, 462, 522, 116, 38, 8);
  g.stroke();
  g.fillStyle = '#4a2436';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 18px Georgia, serif';
  g.fillText(lying.has('sign-dermaga') ? 'DERMAGA SENJA!' : 'DERMAGA SENJA', 520, 542);
  line(g, 578, 614, 578, 466, 7, '#241f42');
  line(g, 578, 466, 554, 466, 6, '#241f42');
  const lit = !lying.has('lantern-dermaga');
  if (lit) {
    const glow = g.createRadialGradient(550, 488, 2, 550, 488, 48);
    glow.addColorStop(0, 'rgba(255,224,150,0.7)');
    glow.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = glow;
    circle(g, 550, 488, 48);
  }
  fillRR(g, 536, 468, 28, 38, 6, '#241f42');
  fillRR(g, 541, 474, 18, 26, 4, lit ? '#ffe9a8' : '#4d4455');
  potPlant(g, 96, 614, 0.85, '#e87ab0', 3);
  fillRR(g, 140, 584, 30, 30, 4, '#0f8a8e');
  ellipse(g, 155, 584, 15, 5, '#7fb8b4');
}
