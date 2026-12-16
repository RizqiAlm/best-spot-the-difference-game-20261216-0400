// paint-kit.js — shared shaded canvas brushes. Scenes paint into a 600x620
// space; a painter receives the lying difference ids and flips only those.

export const SCENE_W = 600;
export const SCENE_H = 620;

export function sky(g, top, mid, low, horizonY = 430) {
  const grad = g.createLinearGradient(0, 0, 0, SCENE_H);
  grad.addColorStop(0, top);
  grad.addColorStop(Math.min(0.95, horizonY / SCENE_H), mid);
  grad.addColorStop(1, low);
  g.fillStyle = grad;
  g.fillRect(0, 0, SCENE_W, SCENE_H);
}

/** Low dawn sun: a bright disc wrapped in two translucent halos. */
export function sunDisc(g, x, y, r, core = '#ffe9b0', halo = 'rgba(255,166,66,0.35)') {
  g.fillStyle = halo;
  circle(g, x, y, r * 2.1);
  g.fillStyle = 'rgba(255,190,90,0.30)';
  circle(g, x, y, r * 1.45);
  g.fillStyle = core;
  circle(g, x, y, r);
  g.fillStyle = 'rgba(255,255,255,0.75)';
  circle(g, x - r * 0.28, y - r * 0.3, r * 0.42);
}

export function circle(g, x, y, r) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
}

export function ring(g, x, y, r, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.stroke();
}

export function ellipse(g, x, y, rx, ry, color) {
  g.fillStyle = color;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
}

export function rr(g, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  g.beginPath();
  g.moveTo(x + rad, y);
  g.arcTo(x + w, y, x + w, y + h, rad);
  g.arcTo(x + w, y + h, x, y + h, rad);
  g.arcTo(x, y + h, x, y, rad);
  g.arcTo(x, y, x + w, y, rad);
  g.closePath();
}

export function fillRR(g, x, y, w, h, r, color) {
  g.fillStyle = color;
  rr(g, x, y, w, h, r);
  g.fill();
}

export function line(g, x1, y1, x2, y2, width, color) {
  g.strokeStyle = color;
  g.lineWidth = width;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.stroke();
}

export function shadow(g, x, y, rx, ry = rx * 0.22) {
  ellipse(g, x, y, rx, ry, 'rgba(2,20,24,0.30)');
}

export function cloud(g, x, y, s, color = 'rgba(255,244,220,0.92)', shade = 'rgba(120,160,170,0.35)') {
  ellipse(g, x, y + 8 * s, 52 * s, 15 * s, shade);
  ellipse(g, x - 34 * s, y + 2 * s, 30 * s, 16 * s, color);
  ellipse(g, x, y - 8 * s, 38 * s, 22 * s, color);
  ellipse(g, x + 36 * s, y + 1 * s, 30 * s, 15 * s, color);
  ellipse(g, x - 8 * s, y - 18 * s, 24 * s, 16 * s, color);
}

/** A bird in flight: two swept wings. `flap` -1..1 bends the wings. */
export function bird(g, x, y, s, color = '#0b3238', flap = 0.4) {
  g.strokeStyle = color;
  g.lineWidth = 3.2 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 14 * s, y - 6 * s * flap);
  g.quadraticCurveTo(x - 6 * s, y + 4 * s, x, y);
  g.quadraticCurveTo(x + 6 * s, y + 4 * s, x + 14 * s, y - 6 * s * flap);
  g.stroke();
}

/** A perched bird with a round body, tail and beak. */
export function perchedBird(g, x, y, s, body = '#17454d', belly = '#f4e3bb') {
  g.fillStyle = body;
  g.beginPath();
  g.moveTo(x - 4 * s, y);
  g.lineTo(x - 16 * s, y + 10 * s);
  g.lineTo(x - 2 * s, y + 8 * s);
  g.closePath();
  g.fill();
  ellipse(g, x, y - 4 * s, 10 * s, 8 * s, body);
  ellipse(g, x + 3 * s, y - 2 * s, 6 * s, 5 * s, belly);
  circle(g, x + 8 * s, y - 11 * s, 6 * s);
  g.fillStyle = '#ff9a3c';
  g.beginPath();
  g.moveTo(x + 13 * s, y - 12 * s);
  g.lineTo(x + 20 * s, y - 10 * s);
  g.lineTo(x + 13 * s, y - 8 * s);
  g.closePath();
  g.fill();
  g.fillStyle = '#fff8e6';
  circle(g, x + 9.5 * s, y - 12 * s, 1.8 * s);
  line(g, x - 2 * s, y + 3 * s, x - 2 * s, y + 9 * s, 1.8 * s, '#0b3238');
  line(g, x + 3 * s, y + 3 * s, x + 3 * s, y + 9 * s, 1.8 * s, '#0b3238');
}

/** Leafy tree: tapered trunk plus three shaded canopy blobs. */
export function tree(g, x, y, s, leaf = '#1d6b52', leafLight = '#35a06f') {
  shadow(g, x, y + 4 * s, 34 * s);
  g.fillStyle = '#5a3d26';
  g.beginPath();
  g.moveTo(x - 6 * s, y);
  g.lineTo(x - 3 * s, y - 52 * s);
  g.lineTo(x + 3 * s, y - 52 * s);
  g.lineTo(x + 7 * s, y);
  g.closePath();
  g.fill();
  line(g, x, y - 44 * s, x - 22 * s, y - 66 * s, 5 * s, '#5a3d26');
  line(g, x, y - 48 * s, x + 24 * s, y - 70 * s, 5 * s, '#5a3d26');
  ellipse(g, x - 26 * s, y - 72 * s, 30 * s, 24 * s, leaf);
  ellipse(g, x + 27 * s, y - 76 * s, 31 * s, 25 * s, leaf);
  ellipse(g, x, y - 96 * s, 38 * s, 30 * s, leaf);
  ellipse(g, x - 14 * s, y - 104 * s, 22 * s, 16 * s, leafLight);
  ellipse(g, x + 18 * s, y - 88 * s, 18 * s, 13 * s, leafLight);
}

/** Palm: curved trunk with drooping fronds and two coconuts. */
export function palm(g, x, y, s, leaf = '#1e7a55') {
  shadow(g, x, y + 4 * s, 30 * s);
  g.strokeStyle = '#6b4a2c';
  g.lineWidth = 8 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x, y);
  g.quadraticCurveTo(x + 8 * s, y - 60 * s, x + 26 * s, y - 104 * s);
  g.stroke();
  const tx = x + 26 * s;
  const ty = y - 104 * s;
  g.strokeStyle = leaf;
  g.lineWidth = 5 * s;
  for (const [dx, dy] of [[-58, -18], [-44, -34], [-16, -42], [16, -40], [44, -28], [58, -8], [40, 14], [-40, 12]]) {
    g.beginPath();
    g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + dx * 0.6 * s, ty + (dy - 14) * s, tx + dx * s, ty + dy * s + 16 * s);
    g.stroke();
  }
  g.fillStyle = '#8a6a35';
  circle(g, tx - 6 * s, ty + 7 * s, 6 * s);
  circle(g, tx + 6 * s, ty + 8 * s, 6 * s);
}

/** Little person, feet at (x,y). opts: skin/shirt/pants/hat/hatColor/flip/skirt/armUp. */
export function person(g, x, y, s, opts = {}) {
  const skin = opts.skin || '#c98a5a';
  const shirt = opts.shirt || '#e4572e';
  const pants = opts.pants || '#274156';
  const flip = opts.flip ? -1 : 1;
  shadow(g, x, y + 2 * s, 17 * s);
  if (opts.skirt) {
    g.fillStyle = opts.skirt;
    g.beginPath();
    g.moveTo(x, y - 40 * s);
    g.lineTo(x - 16 * s, y);
    g.lineTo(x + 16 * s, y);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(0,0,0,0.16)';
    g.beginPath();
    g.moveTo(x, y - 40 * s);
    g.lineTo(x + 16 * s, y);
    g.lineTo(x + 6 * s, y);
    g.closePath();
    g.fill();
  } else {
    line(g, x - 3 * s, y - 34 * s, x - 7 * s, y, 8 * s, pants);
    line(g, x + 4 * s, y - 34 * s, x + 9 * s, y, 8 * s, pants);
    ellipse(g, x - 8 * s, y, 6 * s, 3 * s, '#2b2118');
    ellipse(g, x + 10 * s, y, 6 * s, 3 * s, '#2b2118');
  }
  // torso with a shaded side
  fillRR(g, x - 11 * s, y - 58 * s, 22 * s, 27 * s, 8 * s, shirt);
  fillRR(g, x + 3 * s, y - 58 * s, 8 * s, 27 * s, 6 * s, 'rgba(0,0,0,0.15)');
  // arms
  if (opts.armUp) {
    line(g, x + 9 * s * flip, y - 52 * s, x + 22 * s * flip, y - 74 * s, 7 * s, shirt);
    g.fillStyle = skin;
    circle(g, x + 23 * s * flip, y - 76 * s, 4.5 * s);
  } else {
    line(g, x + 10 * s * flip, y - 52 * s, x + 17 * s * flip, y - 32 * s, 7 * s, shirt);
    g.fillStyle = skin;
    circle(g, x + 17 * s * flip, y - 30 * s, 4.5 * s);
  }
  line(g, x - 10 * s * flip, y - 52 * s, x - 16 * s * flip, y - 34 * s, 7 * s, shirt);
  g.fillStyle = skin;
  circle(g, x - 16 * s * flip, y - 32 * s, 4.5 * s);
  // head
  g.fillStyle = skin;
  circle(g, x, y - 68 * s, 11 * s);
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.beginPath();
  g.arc(x, y - 68 * s, 11 * s, -0.4, 1.5);
  g.lineTo(x, y - 68 * s);
  g.fill();
  g.fillStyle = '#241a12';
  circle(g, x + 4.5 * s * flip, y - 69 * s, 1.7 * s);
  if (opts.hat === 'cap') {
    g.fillStyle = opts.hatColor || '#f2b33d';
    g.beginPath();
    g.arc(x, y - 71 * s, 11.5 * s, Math.PI, 0);
    g.fill();
    fillRR(g, x + (flip > 0 ? 4 : -19) * s, y - 73 * s, 15 * s, 4 * s, 2 * s, opts.hatColor || '#f2b33d');
  } else if (opts.hat === 'cone') {
    g.fillStyle = opts.hatColor || '#e8cf8f';
    g.beginPath();
    g.moveTo(x - 19 * s, y - 72 * s);
    g.lineTo(x, y - 92 * s);
    g.lineTo(x + 19 * s, y - 72 * s);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(0,0,0,0.14)';
    g.beginPath();
    g.moveTo(x, y - 92 * s);
    g.lineTo(x + 19 * s, y - 72 * s);
    g.lineTo(x, y - 72 * s);
    g.closePath();
    g.fill();
  } else if (opts.hat === 'bun') {
    g.fillStyle = '#241a12';
    g.beginPath();
    g.arc(x, y - 70 * s, 11.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    g.fill();
    circle(g, x - 8 * s * flip, y - 79 * s, 5.5 * s);
  } else if (opts.hat === 'scarf') {
    g.fillStyle = opts.hatColor || '#c73e5a';
    g.beginPath();
    g.arc(x, y - 68 * s, 12.5 * s, Math.PI * 0.9, Math.PI * 2.1);
    g.fill();
    fillRR(g, x - 13 * s, y - 70 * s, 6 * s, 20 * s, 3 * s, opts.hatColor || '#c73e5a');
    fillRR(g, x + 7 * s, y - 70 * s, 6 * s, 20 * s, 3 * s, opts.hatColor || '#c73e5a');
  }
}

/** Head-and-shoulders passenger for a train or bus window. */
export function passenger(g, x, y, s, skin, shirt, hat, hatColor) {
  fillRR(g, x - 15 * s, y + 8 * s, 30 * s, 24 * s, 9 * s, shirt);
  g.fillStyle = skin;
  circle(g, x, y - 6 * s, 12 * s);
  g.fillStyle = '#241a12';
  circle(g, x - 4.5 * s, y - 7 * s, 1.8 * s);
  circle(g, x + 4.5 * s, y - 7 * s, 1.8 * s);
  g.strokeStyle = '#7a4a2a';
  g.lineWidth = 2 * s;
  g.beginPath();
  g.arc(x, y - 2 * s, 5 * s, 0.25, Math.PI - 0.25);
  g.stroke();
  if (hat === 'cap') {
    g.fillStyle = hatColor;
    g.beginPath();
    g.arc(x, y - 10 * s, 12.5 * s, Math.PI, 0);
    g.fill();
    fillRR(g, x - 16 * s, y - 12 * s, 32 * s, 4.5 * s, 2 * s, hatColor);
  } else if (hat === 'bun') {
    g.fillStyle = '#241a12';
    g.beginPath();
    g.arc(x, y - 8 * s, 12.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    g.fill();
    circle(g, x + 10 * s, y - 17 * s, 6 * s);
  } else if (hat === 'scarf') {
    g.fillStyle = hatColor;
    g.beginPath();
    g.arc(x, y - 6 * s, 13.5 * s, Math.PI * 0.85, Math.PI * 2.15);
    g.fill();
    fillRR(g, x - 15 * s, y - 8 * s, 6 * s, 22 * s, 3 * s, hatColor);
    fillRR(g, x + 9 * s, y - 8 * s, 6 * s, 22 * s, 3 * s, hatColor);
  }
}

/** Sitting cat silhouette with ears and a curled tail. */
export function cat(g, x, y, s, color = '#2e2a33', flip = 1) {
  ellipse(g, x, y - 8 * s, 11 * s, 13 * s, color);
  g.fillStyle = color;
  circle(g, x + 2 * s * flip, y - 26 * s, 9 * s);
  for (const d of [-1, 1]) {
    g.beginPath();
    g.moveTo(x + (2 + d * 7) * s * flip, y - 32 * s);
    g.lineTo(x + (2 + d * 9) * s * flip, y - 42 * s);
    g.lineTo(x + (2 + d * 1) * s * flip, y - 35 * s);
    g.closePath();
    g.fill();
  }
  g.strokeStyle = color;
  g.lineWidth = 4.5 * s;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 9 * s * flip, y - 2 * s);
  g.quadraticCurveTo(x - 20 * s * flip, y - 4 * s, x - 18 * s * flip, y - 16 * s);
  g.stroke();
  g.fillStyle = '#ffd166';
  circle(g, x + 5 * s * flip, y - 27 * s, 1.9 * s);
}

/** Wooden crate with cross planks. */
export function crate(g, x, y, s, tone = '#a9743f') {
  shadow(g, x, y + 2 * s, 26 * s);
  fillRR(g, x - 24 * s, y - 40 * s, 48 * s, 40 * s, 3 * s, tone);
  g.strokeStyle = 'rgba(70,42,18,0.65)';
  g.lineWidth = 3 * s;
  rr(g, x - 24 * s, y - 40 * s, 48 * s, 40 * s, 3 * s);
  g.stroke();
  line(g, x - 24 * s, y - 40 * s, x + 24 * s, y, 3 * s, 'rgba(70,42,18,0.5)');
  line(g, x + 24 * s, y - 40 * s, x - 24 * s, y, 3 * s, 'rgba(70,42,18,0.5)');
  fillRR(g, x - 24 * s, y - 40 * s, 48 * s, 7 * s, 3 * s, 'rgba(255,230,180,0.35)');
}

/** Suitcase with handle, straps and a sticker. */
export function suitcase(g, x, y, s, body = '#b5502e', strap = '#5f3120') {
  shadow(g, x, y + 2 * s, 30 * s);
  g.strokeStyle = strap;
  g.lineWidth = 4 * s;
  g.beginPath();
  g.moveTo(x - 10 * s, y - 44 * s);
  g.lineTo(x - 10 * s, y - 54 * s);
  g.lineTo(x + 10 * s, y - 54 * s);
  g.lineTo(x + 10 * s, y - 44 * s);
  g.stroke();
  fillRR(g, x - 28 * s, y - 46 * s, 56 * s, 46 * s, 7 * s, body);
  fillRR(g, x - 28 * s, y - 46 * s, 56 * s, 10 * s, 7 * s, 'rgba(255,240,210,0.28)');
  fillRR(g, x - 18 * s, y - 46 * s, 7 * s, 46 * s, 2 * s, strap);
  fillRR(g, x + 11 * s, y - 46 * s, 7 * s, 46 * s, 2 * s, strap);
  fillRR(g, x - 6 * s, y - 32 * s, 13 * s, 10 * s, 2 * s, '#f6e7c8');
  g.fillStyle = '#c73e5a';
  circle(g, x + 0.5 * s, y - 27 * s, 3 * s);
}

/** Terracotta pot with leafy plant and optional flowers. */
export function potPlant(g, x, y, s, flower = '#e4572e', flowers = 3) {
  shadow(g, x, y + 2 * s, 20 * s);
  g.fillStyle = '#b5502e';
  g.beginPath();
  g.moveTo(x - 16 * s, y - 26 * s);
  g.lineTo(x + 16 * s, y - 26 * s);
  g.lineTo(x + 11 * s, y);
  g.lineTo(x - 11 * s, y);
  g.closePath();
  g.fill();
  fillRR(g, x - 18 * s, y - 32 * s, 36 * s, 8 * s, 3 * s, '#cf6a3e');
  g.strokeStyle = '#1d6b52';
  g.lineWidth = 4 * s;
  g.lineCap = 'round';
  for (const [dx, dy] of [[-16, -52], [-6, -62], [5, -64], [16, -50], [0, -48]]) {
    g.beginPath();
    g.moveTo(x, y - 30 * s);
    g.quadraticCurveTo(x + dx * 0.5 * s, y - 44 * s, x + dx * s, y + dy * s);
    g.stroke();
    ellipse(g, x + dx * s, y + dy * s, 7 * s, 4.5 * s, '#2c8a5f');
  }
  g.fillStyle = flower;
  const spots = [[-14, -56], [4, -68], [16, -54], [-2, -50], [10, -60]];
  for (let i = 0; i < Math.min(flowers, spots.length); i++) {
    circle(g, x + spots[i][0] * s, y + spots[i][1] * s, 4.6 * s);
    g.fillStyle = '#ffe9b0';
    circle(g, x + spots[i][0] * s, y + spots[i][1] * s, 1.8 * s);
    g.fillStyle = flower;
  }
}

/** Hanging lamp: cord, shade and a warm glow when lit. */
export function hangingLamp(g, x, y, s, lit = true, shade = '#0f5b63') {
  line(g, x, y - 60 * s, x, y - 12 * s, 3 * s, '#0b3238');
  if (lit) {
    const glow = g.createRadialGradient(x, y + 4 * s, 2, x, y + 4 * s, 46 * s);
    glow.addColorStop(0, 'rgba(255,205,110,0.55)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    g.fillStyle = glow;
    circle(g, x, y + 4 * s, 46 * s);
  }
  g.fillStyle = shade;
  g.beginPath();
  g.moveTo(x - 20 * s, y + 2 * s);
  g.lineTo(x - 7 * s, y - 16 * s);
  g.lineTo(x + 7 * s, y - 16 * s);
  g.lineTo(x + 20 * s, y + 2 * s);
  g.closePath();
  g.fill();
  g.fillStyle = lit ? '#ffe2a0' : '#8fa5a8';
  circle(g, x, y + 5 * s, 6.5 * s);
}

/** Bench with slats and iron legs. */
export function bench(g, x, y, s, wood = '#8a5a33') {
  shadow(g, x, y + 2 * s, 62 * s);
  for (const dx of [-48, 48]) {
    fillRR(g, x + (dx - 4) * s, y - 26 * s, 8 * s, 26 * s, 2 * s, '#22383e');
  }
  fillRR(g, x - 62 * s, y - 34 * s, 124 * s, 9 * s, 4 * s, wood);
  fillRR(g, x - 62 * s, y - 60 * s, 124 * s, 8 * s, 4 * s, wood);
  fillRR(g, x - 62 * s, y - 48 * s, 124 * s, 7 * s, 3.5 * s, wood);
  fillRR(g, x - 62 * s, y - 34 * s, 124 * s, 3.5 * s, 2 * s, 'rgba(255,235,200,0.35)');
  for (const dx of [-56, 52]) {
    fillRR(g, x + dx * s, y - 62 * s, 6 * s, 30 * s, 2 * s, '#22383e');
  }
}

/** Bicycle leaning: two wheels, frame triangle, seat and handlebar. */
export function bicycle(g, x, y, s, frame = '#c73e5a', basket = false) {
  shadow(g, x, y + 2 * s, 58 * s);
  for (const dx of [-38, 38]) {
    ring(g, x + dx * s, y - 24 * s, 24 * s, 4 * s, '#22383e');
    ring(g, x + dx * s, y - 24 * s, 20 * s, 1.6 * s, 'rgba(200,220,220,0.7)');
    g.fillStyle = '#22383e';
    circle(g, x + dx * s, y - 24 * s, 3.5 * s);
  }
  line(g, x - 38 * s, y - 24 * s, x - 6 * s, y - 58 * s, 4.5 * s, frame);
  line(g, x - 6 * s, y - 58 * s, x + 30 * s, y - 60 * s, 4.5 * s, frame);
  line(g, x + 30 * s, y - 60 * s, x + 38 * s, y - 24 * s, 4.5 * s, frame);
  line(g, x - 6 * s, y - 58 * s, x + 4 * s, y - 26 * s, 4.5 * s, frame);
  line(g, x + 4 * s, y - 26 * s, x - 38 * s, y - 24 * s, 4 * s, frame);
  line(g, x + 4 * s, y - 26 * s, x + 30 * s, y - 60 * s, 4 * s, frame);
  fillRR(g, x - 16 * s, y - 64 * s, 20 * s, 6 * s, 3 * s, '#4a3520');
  line(g, x + 30 * s, y - 60 * s, x + 34 * s, y - 70 * s, 4 * s, '#22383e');
  line(g, x + 26 * s, y - 72 * s, x + 42 * s, y - 70 * s, 4 * s, '#22383e');
  g.fillStyle = '#22383e';
  circle(g, x + 4 * s, y - 26 * s, 6 * s);
  if (basket) {
    fillRR(g, x + 38 * s, y - 62 * s, 26 * s, 20 * s, 3 * s, '#b98a4e');
    g.strokeStyle = 'rgba(90,60,25,0.6)';
    g.lineWidth = 2 * s;
    for (let i = 1; i < 4; i++) line(g, x + (38 + i * 6.5) * s, y - 62 * s, x + (38 + i * 6.5) * s, y - 42 * s, 2 * s, 'rgba(90,60,25,0.6)');
    ellipse(g, x + 51 * s, y - 64 * s, 12 * s, 5 * s, '#2c8a5f');
  }
}

/** String of festoon bulbs sagging between two points. */
export function festoon(g, x1, y1, x2, y2, sag, bulbs, litColors) {
  g.strokeStyle = 'rgba(10,35,40,0.8)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  g.stroke();
  for (let i = 0; i < bulbs; i++) {
    const t = (i + 0.5) / bulbs;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const color = litColors[i % litColors.length];
    const glow = g.createRadialGradient(bx, by + 7, 1, bx, by + 7, 17);
    glow.addColorStop(0, 'rgba(255,214,130,0.5)');
    glow.addColorStop(1, 'rgba(255,214,130,0)');
    g.fillStyle = glow;
    circle(g, bx, by + 7, 17);
    line(g, bx, by, bx, by + 4, 2.5, '#0b3238');
    g.fillStyle = color;
    circle(g, bx, by + 8, 5.2);
    g.fillStyle = 'rgba(255,255,255,0.8)';
    circle(g, bx - 1.6, by + 6.4, 1.7);
  }
}

/** Water band with shimmering reflection strokes (deterministic pattern). */
export function water(g, y, color, sparkle = 'rgba(255,225,170,0.55)') {
  g.fillStyle = color;
  g.fillRect(0, y, SCENE_W, SCENE_H - y);
  g.strokeStyle = sparkle;
  g.lineCap = 'round';
  for (let row = 0; row < 9; row++) {
    const wy = y + 14 + row * ((SCENE_H - y - 20) / 9);
    for (let i = 0; i < 7; i++) {
      const wx = ((i * 97 + row * 53) % 560) + 20;
      const len = 16 + ((i * 31 + row * 17) % 30);
      g.lineWidth = 2.6;
      g.globalAlpha = 0.35 + ((i + row) % 3) * 0.22;
      g.beginPath();
      g.moveTo(wx, wy);
      g.lineTo(wx + len, wy);
      g.stroke();
    }
  }
  g.globalAlpha = 1;
}

/** Small house with a pitched roof, door and lit window. */
export function house(g, x, y, s, wall = '#f0dfbc', roof = '#a34a2e', lit = true) {
  shadow(g, x, y + 3 * s, 52 * s);
  fillRR(g, x - 42 * s, y - 62 * s, 84 * s, 62 * s, 3 * s, wall);
  fillRR(g, x + 18 * s, y - 62 * s, 24 * s, 62 * s, 3 * s, 'rgba(0,0,0,0.12)');
  g.fillStyle = roof;
  g.beginPath();
  g.moveTo(x - 52 * s, y - 60 * s);
  g.lineTo(x, y - 96 * s);
  g.lineTo(x + 52 * s, y - 60 * s);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,235,200,0.3)';
  g.beginPath();
  g.moveTo(x - 52 * s, y - 60 * s);
  g.lineTo(x, y - 96 * s);
  g.lineTo(x + 8 * s, y - 60 * s);
  g.closePath();
  g.fill();
  fillRR(g, x - 11 * s, y - 40 * s, 22 * s, 40 * s, 8 * s, '#5f3d22');
  g.fillStyle = '#ffd166';
  circle(g, x + 6 * s, y - 20 * s, 2.6 * s);
  fillRR(g, x - 34 * s, y - 50 * s, 18 * s, 18 * s, 2 * s, lit ? '#ffd98a' : '#33555e');
  fillRR(g, x + 17 * s, y - 50 * s, 18 * s, 18 * s, 2 * s, lit ? '#ffd98a' : '#33555e');
  line(g, x - 25 * s, y - 50 * s, x - 25 * s, y - 32 * s, 2.4 * s, '#5f3d22');
  line(g, x + 26 * s, y - 50 * s, x + 26 * s, y - 32 * s, 2.4 * s, '#5f3d22');
}
