// scenes.js — the album registry: eight hunts in playing order, difficulty
// rising down the list to Dermaga Senja's fifteen differences.

import { stationScene } from './scene-station.js';
import { harborScene } from './scene-harbor.js';
import { sawahScene, tehScene } from './scene-fields.js';
import { warungScene, pasarMalamScene } from './scene-town.js';
import { bengkelScene, dermagaScene } from './scene-workshop.js';

export const SCENES = [
  stationScene,
  harborScene,
  sawahScene,
  warungScene,
  tehScene,
  pasarMalamScene,
  bengkelScene,
  dermagaScene,
];

/** The three ways to hunt a scene. Santai has no clock at all. */
export const DIFFICULTIES = [
  { id: 'santai', label: 'Santai', seconds: 0, diffLimit: 8, clickScale: 1.25, wrongCost: 8 },
  { id: 'peron', label: 'Peron', seconds: 240, diffLimit: 99, clickScale: 1.0, wrongCost: 12 },
  { id: 'ramai', label: 'Ramai', seconds: 150, diffLimit: 99, clickScale: 0.8, wrongCost: 16 },
];
