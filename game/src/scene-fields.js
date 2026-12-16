// scene-fields.js — "Sawah Terasering" and "Kebun Teh": terraced rice with
// ducks and a scarecrow, then tea rows with pickers. Each field lies.

import {
  SCENE_W, SCENE_H, sky, sunDisc, circle, ring, ellipse, rr, fillRR, line,
  shadow, cloud, bird, tree, palm, person, cat, crate, potPlant, house,
} from './paint-kit.js';

export const sawahScene = {
  id: 'sawah-terasering',
  title: 'Sawah Terasering',
  subtitle: 'Bebek-bebek sudah turun ke petak',
  elements: [
    'langit hijau', 'matahari', 'awan', 'gunung', 'teras atas',
    'teras tengah', 'teras bawah', 'air petak', 'pematang', 'bibit padi',
    'gubuk', 'atap gubuk', 'jendela gubuk', 'orang-orangan', 'topi caping',
    'baju orang-orangan', 'petani', 'cangkul', 'keranjang bibit', 'bebek',
    'anak bebek', 'pohon kelapa', 'pohon rindang', 'burung', 'capung',
    'kupu-kupu', 'ember', 'gayung', 'jerami', 'pagar bambu', 'pot bunga',
    'kucing', 'layang-layang', 'tali layangan', 'papan petak', 'kerbau',
    'salju gunung', 'bayangan teras', 'jerami kering', 'rumput pematang',
  ],
  diffs: [
    { id: 'duck-count', x: 150, y: 492, r: 58, kind: 'jumlah', label: 'Bebek kurang satu' },
    { id: 'scarecrow-hat', x: 452, y: 292, r: 50, kind: 'warna', label: 'Topi orang-orangan berganti' },
    { id: 'hut-window', x: 108, y: 318, r: 46, kind: 'muncul', label: 'Jendela gubuk padam' },
    { id: 'kite-color', x: 470, y: 110, r: 50, kind: 'warna', label: 'Layang-layang berganti warna' },
    { id: 'farmer-shirt', x: 300, y: 520, r: 52, kind: 'warna', label: 'Baju petani berubah' },
    { id: 'seedling-rows', x: 250, y: 432, r: 56, kind: 'jumlah', label: 'Baris bibit berkurang' },
    { id: 'cat-spot', x: 540, y: 566, r: 46, kind: 'hilang', label: 'Kucing di pematang hilang' },
    { id: 'bucket-color', x: 368, y: 580, r: 44, kind: 'warna', label: 'Ember berganti warna' },
    { id: 'sign-text', x: 64, y: 446, r: 48, kind: 'teks', label: 'Papan petak berubah' },
    { id: 'buffalo', x: 522, y: 262, r: 52, kind: 'hilang', label: 'Kerbau jauh hilang' },
    { id: 'butterfly', x: 206, y: 398, r: 44, kind: 'muncul', label: 'Kupu-kupu muncul' },
  ],
  paint(g, lying) {
    sky(g, '#7ec8c0', '#bfe6cf', '#f6e7bb', 300);
    sunDisc(g, 96, 92, 34, '#fff3c4', 'rgba(255,190,90,0.30)');
    cloud(g, 300, 78, 0.8, 'rgba(255,255,248,0.95)', 'rgba(120,170,160,0.35)');
    cloud(g, 520, 150, 0.6, 'rgba(255,255,248,0.9)', 'rgba(120,170,160,0.3)');
    mountain(g);
    kite(g, lying);
    bird(g, 210, 130, 1.0, '#2e5a52', 0.5);
    bird(g, 258, 156, 0.85, '#2e5a52', -0.2);
    terraces(g, lying);
    house(g, 108, 372, 0.95, '#f0dfbc', '#a34a2e', !lying.has('hut-window'));
    potPlant(g, 170, 378, 0.7, '#e4572e', 3);
    palm(g, 40, 420, 0.95);
    tree(g, 556, 420, 0.9);
    scarecrow(g, lying);
    if (!lying.has('buffalo')) buffalo(g, 522, 276, 0.8);
    plotSign(g, lying);
    ducks(g, lying);
    farmer(g, lying);
    foregroundSawah(g, lying);
  },
};

function mountain(g) {
  g.fillStyle = '#4d8a7a';
  g.beginPath();
  g.moveTo(0, 300);
  g.lineTo(180, 168);
  g.lineTo(330, 262);
  g.lineTo(470, 150);
  g.lineTo(600, 268);
  g.lineTo(600, 330);
  g.lineTo(0, 330);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.5)';
  g.beginPath();
  g.moveTo(152, 190);
  g.lineTo(180, 168);
  g.lineTo(208, 190);
  g.lineTo(192, 200);
  g.lineTo(180, 190);
  g.lineTo(166, 202);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(30,90,70,0.45)';
  g.beginPath();
  g.moveTo(330, 262);
  g.lineTo(470, 150);
  g.lineTo(600, 268);
  g.lineTo(600, 330);
  g.lineTo(430, 330);
  g.closePath();
  g.fill();
}

function kite(g, lying) {
  const x = 470;
  const y = 110;
  g.strokeStyle = 'rgba(60,70,60,0.6)';
  g.lineWidth = 1.8;
  g.beginPath();
  g.moveTo(x, y + 34);
  g.quadraticCurveTo(x - 60, y + 130, x - 150, y + 230);
  g.stroke();
  const main = lying.has('kite-color') ? '#0f8a8e' : '#e4572e';
  const side = lying.has('kite-color') ? '#f2b33d' : '#c73e5a';
  g.fillStyle = main;
  g.beginPath();
  g.moveTo(x, y - 40);
  g.lineTo(x + 34, y);
  g.lineTo(x, y + 44);
  g.lineTo(x - 34, y);
  g.closePath();
  g.fill();
  g.fillStyle = side;
  g.beginPath();
  g.moveTo(x, y - 40);
  g.lineTo(x + 34, y);
  g.lineTo(x, y);
  g.closePath();
  g.fill();
  g.beginPath();
  g.moveTo(x, y + 44);
  g.lineTo(x - 34, y);
  g.lineTo(x, y);
  g.closePath();
  g.fill();
  line(g, x, y - 40, x, y + 44, 2.5, 'rgba(90,50,20,0.7)');
  line(g, x - 34, y, x + 34, y, 2.5, 'rgba(90,50,20,0.7)');
  // Tail bows.
  for (let i = 0; i < 4; i++) {
    const tx = x - 8 - i * 13;
    const ty = y + 52 + i * 20;
    g.fillStyle = i % 2 ? '#f2b33d' : '#fdf3d8';
    ellipse(g, tx - 7, ty, 7, 4.5, g.fillStyle);
    ellipse(g, tx + 7, ty, 7, 4.5, g.fillStyle);
  }
}

function terraces(g, lying) {
  // Three flooded steps sweeping down the panel.
  const steps = [
    { y: 330, h: 62, water: '#a8d8c8', bank: '#7a5a35' },
    { y: 392, h: 74, water: '#8fd0b8', bank: '#6b4a2c' },
    { y: 466, h: 154, water: '#79c4a4', bank: '#5f3d22' },
  ];
  steps.forEach((step, idx) => {
    g.fillStyle = step.water;
    g.beginPath();
    g.moveTo(0, step.y + 18);
    g.quadraticCurveTo(200, step.y - 12, 400, step.y + 10);
    g.quadraticCurveTo(520, step.y + 22, 600, step.y + 6);
    g.lineTo(600, step.y + step.h);
    g.lineTo(0, step.y + step.h);
    g.closePath();
    g.fill();
    // Sky reflection sheen.
    g.fillStyle = 'rgba(255,255,240,0.30)';
    g.beginPath();
    g.moveTo(0, step.y + 18);
    g.quadraticCurveTo(200, step.y - 12, 400, step.y + 10);
    g.quadraticCurveTo(520, step.y + 22, 600, step.y + 6);
    g.lineTo(600, step.y + 20);
    g.quadraticCurveTo(400, step.y + 34, 0, step.y + 34);
    g.closePath();
    g.fill();
    // Earthen bank at the front edge of the step.
    g.fillStyle = step.bank;
    g.fillRect(0, step.y + step.h - 12, SCENE_W, 12);
    g.fillStyle = 'rgba(255,235,200,0.25)';
    g.fillRect(0, step.y + step.h - 12, SCENE_W, 4);
    riceRows(g, step.y + 26, step.h - 36, idx, lying);
  });
}

function riceRows(g, top, height, stepIdx, lying) {
  // Tufts of young rice in loose rows; one row vanishes on the lying field.
  const rows = 3;
  for (let row = 0; row < rows; row++) {
    if (stepIdx === 1 && row === 1 && lying.has('seedling-rows')) continue;
    const y = top + (row + 0.5) * (height / rows);
    for (let i = 0; i < 13; i++) {
      const x = 26 + i * 46 + ((row * 19 + stepIdx * 7) % 23);
      if (stepIdx === 2 && x > 210 && x < 420 && row > 0) continue; // farmer clearing
      riceTuft(g, x, y, 0.8 + row * 0.16);
    }
  }
}

function riceTuft(g, x, y, s) {
  g.strokeStyle = '#2c8a5f';
  g.lineWidth = 2.6 * s;
  g.lineCap = 'round';
  for (const dx of [-7, -3, 1, 5, 9]) {
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + dx * s, y - 12 * s, x + dx * 1.7 * s, y - 20 * s);
    g.stroke();
  }
  ellipse(g, x, y + 2 * s, 9 * s, 3 * s, 'rgba(255,255,240,0.35)');
}

function scarecrow(g, lying) {
  const x = 452;
  const y = 430;
  shadow(g, x, y + 4, 34);
  line(g, x, y, x, y - 118, 7, '#6b4a2c');
  line(g, x - 52, y - 92, x + 52, y - 100, 6, '#6b4a2c');
  // Straw-stuffed shirt.
  fillRR(g, x - 24, y - 104, 48, 56, 10, '#c73e5a');
  fillRR(g, x - 24, y - 104, 48, 12, 6, 'rgba(255,240,210,0.3)');
  g.strokeStyle = '#e8cf8f';
  g.lineWidth = 3;
  g.lineCap = 'round';
  for (const dx of [-52, -44, 44, 52]) {
    line(g, x + dx, y - 96, x + dx + (dx < 0 ? -8 : 8), y - 80, 3, '#e8cf8f');
  }
  for (let i = 0; i < 5; i++) line(g, x - 18 + i * 9, y - 48, x - 20 + i * 10, y - 32, 3, '#e8cf8f');
  // Head and hat.
  g.fillStyle = '#e8cf8f';
  circle(g, x, y - 118, 17);
  g.fillStyle = '#5f3d22';
  circle(g, x - 6, y - 121, 2.4);
  circle(g, x + 6, y - 121, 2.4);
  g.strokeStyle = '#5f3d22';
  g.lineWidth = 2.4;
  g.beginPath();
  g.arc(x, y - 112, 7, 0.3, Math.PI - 0.3);
  g.stroke();
  if (lying.has('scarecrow-hat')) {
    g.fillStyle = '#0f8a8e';
    g.beginPath();
    g.arc(x, y - 128, 18, Math.PI, 0);
    g.fill();
    fillRR(g, x - 4, y - 132, 30, 6, 3, '#0f8a8e');
  } else {
    g.fillStyle = '#e8cf8f';
    g.beginPath();
    g.moveTo(x - 30, y - 126);
    g.lineTo(x, y - 158);
    g.lineTo(x + 30, y - 126);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(0,0,0,0.13)';
    g.beginPath();
    g.moveTo(x, y - 158);
    g.lineTo(x + 30, y - 126);
    g.lineTo(x, y - 126);
    g.closePath();
    g.fill();
  }
}

function buffalo(g, x, y, s) {
  ellipse(g, x, y, 46 * s, 24 * s, '#4a423c');
  ellipse(g, x - 12 * s, y - 16 * s, 24 * s, 14 * s, '#574c44');
  ellipse(g, x + 50 * s, y - 8 * s, 17 * s, 13 * s, '#4a423c');
  g.strokeStyle = '#e8dcc0';
  g.lineWidth = 5 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.arc(x + 52 * s, y - 20 * s, 15 * s, Math.PI * 0.9, Math.PI * 1.9);
  g.stroke();
  for (const dx of [-32, -14, 22, 38]) {
    line(g, x + dx * s, y + 16 * s, x + dx * s, y + 44 * s, 9 * s, '#403832');
  }
  line(g, x - 46 * s, y - 8 * s, x - 56 * s, y + 26 * s, 5 * s, '#403832');
  g.fillStyle = '#241a12';
  circle(g, x + 56 * s, y - 12 * s, 3 * s);
}

function plotSign(g, lying) {
  line(g, 64, 470, 64, 420, 6, '#6b4a2c');
  fillRR(g, 22, 402, 84, 34, 7, '#fdf3d8');
  g.strokeStyle = '#7a5a35';
  g.lineWidth = 3;
  rr(g, 22, 402, 84, 34, 7);
  g.stroke();
  g.fillStyle = '#4a3520';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 17px Georgia, serif';
  g.fillText(lying.has('sign-text') ? 'PETAK 8' : 'PETAK 3', 64, 420);
}

function duck(g, x, y, s, flip = 1, duckling = false) {
  ellipse(g, x, y + 8 * s, 26 * s, 5 * s, 'rgba(255,255,240,0.4)');
  ellipse(g, x, y, 22 * s, 14 * s, duckling ? '#f2d060' : '#fdf6e8');
  ellipse(g, x - 4 * s * flip, y - 3 * s, 13 * s, 8 * s, duckling ? '#e8bc40' : '#e8dcc0');
  g.fillStyle = duckling ? '#f2d060' : '#fdf6e8';
  circle(g, x + 18 * s * flip, y - 13 * s, 9.5 * s);
  g.fillStyle = '#f28c28';
  ellipse(g, x + 28 * s * flip, y - 11 * s, 8 * s, 4 * s, '#f28c28');
  g.fillStyle = '#241a12';
  circle(g, x + 20 * s * flip, y - 15 * s, 2 * s);
  g.fillStyle = duckling ? '#e8bc40' : '#e8dcc0';
  g.beginPath();
  g.moveTo(x - 20 * s * flip, y - 4 * s);
  g.lineTo(x - 32 * s * flip, y - 12 * s);
  g.lineTo(x - 18 * s * flip, y + 4 * s);
  g.closePath();
  g.fill();
}

function ducks(g, lying) {
  const count = lying.has('duck-count') ? 3 : 4;
  const spots = [[92, 500, 1, 1], [152, 524, 0.92, 1], [212, 498, 0.85, -1], [128, 556, 0.95, 1]];
  for (let i = 0; i < count; i++) duck(g, spots[i][0], spots[i][1], spots[i][2], spots[i][3]);
  duck(g, 182, 548, 0.55, 1, true);
  duck(g, 214, 560, 0.5, 1, true);
}

function farmer(g, lying) {
  const x = 300;
  const y = 590;
  person(g, x, y, 1.08, {
    skin: '#8a5a33',
    shirt: lying.has('farmer-shirt') ? '#c73e5a' : '#0f8a8e',
    pants: '#4a3520',
    hat: 'cone',
  });
  // Hoe over the shoulder and a seedling basket at the feet.
  line(g, x + 14, y - 66, x + 58, y - 118, 5, '#8a5a33');
  fillRR(g, x + 50, y - 128, 26, 12, 3, '#7a8a90');
  crate(g, x - 52, y, 0.85, '#b98a4e');
  for (let i = 0; i < 4; i++) riceTuft(g, x - 68 + i * 12, y - 36, 0.9);
}

function foregroundSawah(g, lying) {
  // Bamboo fence along the bottom bank.
  for (let x = 16; x < SCENE_W; x += 44) {
    fillRR(g, x, 588, 9, 32, 4, '#b98a4e');
  }
  line(g, 0, 598, SCENE_W, 598, 5, '#a9743f');
  // Hay stack.
  ellipse(g, 470, 592, 52, 30, '#e8cf8f');
  ellipse(g, 470, 574, 36, 24, '#f0dcab');
  g.strokeStyle = 'rgba(160,120,50,0.6)';
  g.lineWidth = 2.5;
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.arc(470, 596, 18 + i * 9, Math.PI * 1.05, Math.PI * 1.95);
    g.stroke();
  }
  // Bucket with a dipper.
  fillRR(g, 354, 572, 30, 32, 4, lying.has('bucket-color') ? '#e4572e' : '#0f8a8e');
  fillRR(g, 354, 572, 30, 8, 4, 'rgba(255,255,240,0.45)');
  line(g, 384, 576, 404, 560, 4, '#8a5a33');
  ellipse(g, 408, 558, 9, 6, '#b98a4e');
  if (!lying.has('cat-spot')) cat(g, 540, 612, 0.9, '#8a5a33');
  if (lying.has('butterfly')) {
    ellipse(g, 198, 392, 11, 7, '#e87ab0');
    ellipse(g, 216, 392, 11, 7, '#e87ab0');
    ellipse(g, 207, 398, 4, 9, '#5f3d22');
  } else {
    // Dragonfly instead, hovering over the water.
    ellipse(g, 196, 394, 13, 4, 'rgba(190,235,240,0.85)');
    ellipse(g, 220, 394, 13, 4, 'rgba(190,235,240,0.85)');
    line(g, 208, 390, 208, 410, 4, '#0f8a8e');
    g.fillStyle = '#0a4a52';
    circle(g, 208, 388, 4.5);
  }
}

export const tehScene = {
  id: 'kebun-teh',
  title: 'Kebun Teh',
  subtitle: 'Pemetik naik sebelum kabut turun',
  elements: [
    'langit kabut', 'matahari', 'bukit teh', 'baris teh', 'semak teh',
    'jalan tanah', 'pemetik satu', 'pemetik dua', 'pemetik tiga',
    'keranjang punggung', 'daun teh', 'topi caping', 'selendang',
    'pondok timbang', 'atap pondok', 'timbangan', 'karung daun',
    'pohon peneduh', 'pinus', 'burung', 'awan rendah', 'sepeda',
    'keranjang sepeda', 'papan kebun', 'bendera pondok', 'kucing',
    'pot bunga', 'bunga liar', 'lampu kebun', 'gentong', 'keranjang kosong',
    'payung pemetik', 'semak berbunga', 'bayangan bukit', 'daun muda',
    'tali keranjang', 'jalan setapak', 'rumput tepi', 'kabut tipis',
    'batu jalan',
  ],
  diffs: [
    { id: 'picker-scarf', x: 196, y: 452, r: 52, kind: 'warna', label: 'Selendang pemetik berganti' },
    { id: 'basket-load', x: 373, y: 470, r: 52, kind: 'jumlah', label: 'Keranjang daun berkurang' },
    { id: 'flag-pondok', x: 492, y: 196, r: 46, kind: 'warna', label: 'Bendera pondok berganti' },
    { id: 'sign-teh', x: 84, y: 520, r: 50, kind: 'teks', label: 'Papan kebun berubah' },
    { id: 'lamp-teh', x: 548, y: 420, r: 46, kind: 'muncul', label: 'Lampu kebun padam' },
    { id: 'umbrella-teh', x: 300, y: 560, r: 56, kind: 'hilang', label: 'Payung pemetik hilang' },
    { id: 'cat-pondok', x: 448, y: 330, r: 46, kind: 'hilang', label: 'Kucing pondok hilang' },
    { id: 'bird-teh', x: 150, y: 128, r: 50, kind: 'jumlah', label: 'Burung kabut kurang satu' },
    { id: 'flower-teh', x: 96, y: 596, r: 48, kind: 'warna', label: 'Bunga liar berganti warna' },
    { id: 'scale-teh', x: 500, y: 320, r: 48, kind: 'arah', label: 'Jarum timbangan bergeser' },
    { id: 'bike-basket', x: 245, y: 564, r: 48, kind: 'muncul', label: 'Keranjang sepeda muncul' },
  ],
  paint(g, lying) {
    sky(g, '#9fd4c8', '#cfe8d4', '#f2ecc8', 280);
    sunDisc(g, 512, 84, 30, '#fff6d8', 'rgba(255,210,130,0.30)');
    cloud(g, 150, 210, 1.1, 'rgba(255,255,250,0.75)', 'rgba(140,180,170,0.30)');
    cloud(g, 440, 250, 0.9, 'rgba(255,255,250,0.65)', 'rgba(140,180,170,0.28)');
    teaHills(g);
    birdsTeh(g, lying);
    pondok(g, lying);
    tree(g, 66, 380, 1.05, '#1d6b52', '#35a06f');
    pine(g, 556, 392, 1.0);
    pickers(g, lying);
    foregroundTeh(g, lying);
  },
};

function teaHills(g) {
  // Rolling hills banded with curved tea rows.
  const bands = [
    { y: 250, color: '#5da873', row: 'rgba(20,80,50,0.35)' },
    { y: 340, color: '#3f9464', row: 'rgba(14,70,42,0.4)' },
    { y: 446, color: '#2c7f52', row: 'rgba(10,60,36,0.45)' },
  ];
  bands.forEach((band, idx) => {
    g.fillStyle = band.color;
    g.beginPath();
    g.moveTo(0, band.y + 40);
    g.quadraticCurveTo(180, band.y - 46, 360, band.y + 6);
    g.quadraticCurveTo(500, band.y + 40, 600, band.y - 6);
    g.lineTo(600, SCENE_H);
    g.lineTo(0, SCENE_H);
    g.closePath();
    g.fill();
    g.strokeStyle = band.row;
    g.lineWidth = 7;
    g.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const yy = band.y + 26 + i * 30;
      g.beginPath();
      g.moveTo(-10, yy + 26);
      g.quadraticCurveTo(190, yy - 34, 370, yy + 8);
      g.quadraticCurveTo(500, yy + 38, 610, yy - 8);
      g.stroke();
    }
    // Bush blobs along the rows.
    for (let i = 0; i < 16; i++) {
      const x = 24 + i * 37 + ((idx * 13 + i * 7) % 17);
      const y = band.y + 44 + ((i * 29 + idx * 11) % 62);
      ellipse(g, x, y, 21, 12, 'rgba(18,84,48,0.55)');
      ellipse(g, x - 6, y - 5, 12, 7, 'rgba(90,190,120,0.6)');
    }
  });
  // Dirt path switchbacking down the middle.
  g.strokeStyle = '#c9a876';
  g.lineWidth = 26;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(486, 352);
  g.quadraticCurveTo(360, 420, 402, 486);
  g.quadraticCurveTo(436, 540, 330, 620);
  g.stroke();
  g.strokeStyle = 'rgba(120,90,50,0.5)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(486, 352);
  g.quadraticCurveTo(360, 420, 402, 486);
  g.quadraticCurveTo(436, 540, 330, 620);
  g.stroke();
}

function birdsTeh(g, lying) {
  const count = lying.has('bird-teh') ? 2 : 3;
  const spots = [[108, 118, 1.0], [158, 142, 0.85], [204, 112, 0.9]];
  for (let i = 0; i < count; i++) bird(g, spots[i][0], spots[i][1], spots[i][2], '#2e5a52', 0.4);
}

function pine(g, x, y, s) {
  shadow(g, x, y + 4 * s, 30 * s);
  fillRR(g, x - 5 * s, y - 44 * s, 10 * s, 44 * s, 4 * s, '#5a3d26');
  for (let i = 0; i < 3; i++) {
    const w = (56 - i * 13) * s;
    const ty = y - (40 + i * 34) * s;
    g.fillStyle = i % 2 ? '#1d6b52' : '#17573f';
    g.beginPath();
    g.moveTo(x - w, ty);
    g.lineTo(x, ty - 52 * s);
    g.lineTo(x + w, ty);
    g.closePath();
    g.fill();
  }
}

function pondok(g, lying) {
  const x = 492;
  house(g, x, 348, 0.92, '#f0dfbc', '#7a4a2e', true);
  // Flag pole and pennant on the roof.
  line(g, x, 262, x, 196, 4, '#5f3d22');
  g.fillStyle = lying.has('flag-pondok') ? '#0f8a8e' : '#e4572e';
  g.beginPath();
  g.moveTo(x, 196);
  g.quadraticCurveTo(x + 28, 202, x + 42, 210);
  g.quadraticCurveTo(x + 24, 216, x, 222);
  g.closePath();
  g.fill();
  // Hanging scale beside the door: beam tips one way or the other.
  const tilt = lying.has('scale-teh') ? 12 : -12;
  line(g, x + 52, 348, x + 52, 282, 6, '#5f3d22');
  line(g, x + 22, 288 + tilt, x + 82, 288 - tilt, 5, '#5f3d22');
  line(g, x + 26, 288 + tilt, x + 26, 312 + tilt, 2.5, '#8a5a33');
  line(g, x + 78, 288 - tilt, x + 78, 312 - tilt, 2.5, '#8a5a33');
  ellipse(g, x + 26, 316 + tilt, 17, 6, '#b98a4e');
  ellipse(g, x + 78, 316 - tilt, 17, 6, '#8a6a35');
  ellipse(g, x + 26, 310 + tilt, 13, 8, '#35a06f');
  // Sacks of leaves and the pondok cat.
  ellipse(g, x - 62, 340, 24, 20, '#c9b088');
  ellipse(g, x - 62, 322, 15, 11, '#35a06f');
  ellipse(g, x - 30, 346, 20, 16, '#bfa87e');
  if (!lying.has('cat-pondok')) cat(g, x - 44, 348, 0.85, '#2e2a33');
  potPlant(g, x + 66, 352, 0.7, '#e87ab0', 3);
}

function picker(g, x, y, s, shirt, scarf, load) {
  person(g, x, y, s, { skin: '#a9713f', shirt, skirt: '#33555e', hat: 'cone' });
  // Scarf band across the torso.
  g.save();
  g.translate(x, y - 46 * s);
  g.rotate(0.5);
  fillRR(g, -15 * s, -5 * s, 30 * s, 10 * s, 4 * s, scarf);
  g.restore();
  // Back basket heaped with leaves (load 0..3).
  const bx = x - 26 * s;
  const by = y - 34 * s;
  g.fillStyle = '#b98a4e';
  g.beginPath();
  g.moveTo(bx - 18 * s, by - 34 * s);
  g.lineTo(bx + 18 * s, by - 34 * s);
  g.lineTo(bx + 13 * s, by);
  g.lineTo(bx - 13 * s, by);
  g.closePath();
  g.fill();
  g.strokeStyle = 'rgba(90,60,25,0.55)';
  g.lineWidth = 2.2 * s;
  for (let i = 0; i < 3; i++) line(g, bx - 17 * s, by - (26 - i * 9) * s, bx + 17 * s, by - (26 - i * 9) * s, 2.2 * s, 'rgba(90,60,25,0.55)');
  for (let i = 0; i < load; i++) {
    ellipse(g, bx + (i - 1) * 11 * s, by - (38 + (i % 2) * 6) * s, 12 * s, 8 * s, '#35a06f');
  }
}

function pickers(g, lying) {
  picker(g, 196, 496, 1.05, '#c73e5a', lying.has('picker-scarf') ? '#0f8a8e' : '#f2b33d', 3);
  picker(g, 402, 536, 1.1, '#0f8a8e', '#e4572e', lying.has('basket-load') ? 1 : 3);
  picker(g, 118, 420, 0.82, '#f2b33d', '#c73e5a', 2);
  // Resting umbrella planted in the rows.
  if (!lying.has('umbrella-teh')) {
    line(g, 300, 612, 300, 540, 4, '#5f3d22');
    g.fillStyle = '#e4572e';
    g.beginPath();
    g.moveTo(246, 552);
    g.quadraticCurveTo(300, 500, 354, 552);
    for (let i = 4; i >= 0; i--) {
      g.quadraticCurveTo(246 + (i + 0.5) * 21.6, 562, 246 + i * 21.6, 552);
    }
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(255,240,210,0.5)';
    g.beginPath();
    g.moveTo(300, 516);
    g.lineTo(278, 554);
    g.lineTo(300, 554);
    g.closePath();
    g.fill();
  }
}

function foregroundTeh(g, lying) {
  // Garden sign.
  line(g, 84, 566, 84, 510, 7, '#6b4a2c');
  fillRR(g, 26, 486, 116, 40, 8, '#fdf3d8');
  g.strokeStyle = '#2c7f52';
  g.lineWidth = 3.5;
  rr(g, 26, 486, 116, 40, 8);
  g.stroke();
  g.fillStyle = '#17573f';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 19px Georgia, serif';
  g.fillText(lying.has('sign-teh') ? 'BLOK MELATI' : 'BLOK KENANGA', 84, 507);
  // Wild flowers along the bottom.
  const flower = lying.has('flower-teh') ? '#e87ab0' : '#f2b33d';
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 17;
    const y = 612 - (i % 3) * 7;
    line(g, x, y, x, y - 16, 2.6, '#1d6b52');
    g.fillStyle = flower;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(g, x + Math.cos(a) * 5, y - 20 + Math.sin(a) * 5, 4.2);
    }
    g.fillStyle = '#fff6d8';
    circle(g, x, y - 20, 3.2);
  }
  // Bicycle with (or without) its front basket of leaves.
  bicycleTeh(g, lying);
  // Garden lamp post.
  line(g, 548, 614, 548, 452, 7, '#22383e');
  const lit = !lying.has('lamp-teh');
  if (lit) {
    const glow = g.createRadialGradient(548, 438, 2, 548, 438, 46);
    glow.addColorStop(0, 'rgba(255,224,150,0.6)');
    glow.addColorStop(1, 'rgba(255,224,150,0)');
    g.fillStyle = glow;
    circle(g, 548, 438, 46);
  }
  fillRR(g, 533, 418, 30, 38, 7, '#22383e');
  fillRR(g, 538, 424, 20, 26, 5, lit ? '#ffe9a8' : '#4d6a72');
  g.fillStyle = '#22383e';
  g.beginPath();
  g.moveTo(528, 418);
  g.lineTo(548, 400);
  g.lineTo(568, 418);
  g.closePath();
  g.fill();
  // Water jar and stacked empty baskets.
  ellipse(g, 470, 592, 26, 24, '#7a4a2e');
  ellipse(g, 470, 570, 15, 7, '#5f3d22');
  ellipse(g, 470, 569, 12, 5, '#7fb8b4');
  for (let i = 0; i < 3; i++) {
    fillRR(g, 500, 600 - i * 17, 52, 15, 5, i % 2 ? '#a9743f' : '#b98a4e');
  }
}

function bicycleTeh(g, lying) {
  const x = 196;
  const y = 614;
  shadow(g, x, y + 2, 56);
  for (const dx of [-36, 36]) {
    ring(g, x + dx, y - 23, 23, 4, '#22383e');
    g.fillStyle = '#22383e';
    circle(g, x + dx, y - 23, 3.5);
  }
  line(g, x - 36, y - 23, x - 6, y - 56, 4.5, '#0f6b6e');
  line(g, x - 6, y - 56, x + 28, y - 58, 4.5, '#0f6b6e');
  line(g, x + 28, y - 58, x + 36, y - 23, 4.5, '#0f6b6e');
  line(g, x - 6, y - 56, x + 4, y - 25, 4.5, '#0f6b6e');
  line(g, x + 4, y - 25, x - 36, y - 23, 4, '#0f6b6e');
  fillRR(g, x - 16, y - 62, 20, 6, 3, '#4a3520');
  line(g, x + 28, y - 58, x + 32, y - 68, 4, '#22383e');
  line(g, x + 24, y - 70, x + 40, y - 68, 4, '#22383e');
  if (lying.has('bike-basket')) {
    fillRR(g, x + 36, y - 60, 26, 20, 3, '#b98a4e');
    ellipse(g, x + 49, y - 62, 12, 6, '#35a06f');
  }
}
