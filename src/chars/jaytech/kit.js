// JayTech's kit (contract: src/chars/index.js): the voxel lobster with his saxophone (model.js) — the moveset, clips,
// Overclock and effects view are still Bryan's stop-sign set (moves.js, anims.js, musou.js, view.js), stood in until
// the electric-pulse rework lands.
import { MOVES, AIR_CHAIN_MAX } from './moves.js';
import { BRYAN_CLIPS, runPose, rollPose } from './anims.js';
import { createJaytechModel, createJaytechSecondary, SAX, SAX_SCALE } from './model.js';
import { SQUAT, squatFit } from '../shared/squat.js';
import { createMusou } from './musou.js';
import { createMusouView } from './view.js';

export const JAYTECH_KIT = {
  moves: MOVES, airChainMax: AIR_CHAIN_MAX,
  clips: BRYAN_CLIPS, feet: {},
  rig: SQUAT, fit: squatFit({ w: SAX_SCALE, tip: SAX.tip, butt: SAX.butt }),   // a squat little lobster: the clips are fitted to it
  runPose, rollPose,
  dashPlant: MOVES.dash.lunge[1][0] + 4,
  model: createJaytechModel, secondary: createJaytechSecondary,
  // the ribbon follows the horn's swings only (same move list as the sign's, until the pulse moveset replaces it)
  trail: { base: SAX.base, baseHeavy: SAX.base, tip: SAX.tip, moves: ['n2', 'n4', 'n6', 'c1', 'c4', 'c6', 'jatk', 'jc'] },
  // vfx.js heavy / charge palette: electric cyan with a violet edge (linear HDR)
  fx: {
    needle: [[0.4, 2.2, 3.0], [2.0, 0.7, 3.0], [1.2, 2.7, 3.0]],
    hot: [[0.05, 0.42, 0.62], [0.08, 0.5, 0.66], [0.14, 0.58, 0.7], [0.5, 2.3, 2.8]],
    burst: [0.06, 0.44, 0.62], flash: [1.2, 2.6, 2.8], slash: [0.7, 2.6, 3.0], pulse: [0.25, 1.5, 2.0],
    light: [0.4, 0.85, 1], crack: [0.4, 2.2, 2.8], wall: [0.2, 1.0, 1.5], ring: [0.5, 2.0, 2.6], shard: [2.0, 0.8, 3.0],
    glint: [1.0, 2.5, 2.8], glitter: [1.2, 2.5, 2.8],
    glow: [0x005a7a, 0x38e8ff, 0.3],
    trail: { white: [0.8, 1.1, 1.2], fringe: [0.1, 0.5, 1.0], hot: [0.6, 1.6, 1.9], glow: [0.15, 1.1, 1.6] },
  },
  createMusou, createMusouView,
};
