// Voxel JayTech on the squat rig (src/chars/shared/squat.js): a stout little lobster — crimson shell plates over a pale
// belly, bead eyes on stalks, a tucked tail with its fan, a big crusher claw on the left arm and a neater cutter on the
// right: the hand on his instrument. Weapon: a brass saxophone (weapon joint: origin = the grip on the body tube, +Z up
// the tube to the mouthpiece, the bell curving up the +Y side so its mouth looks where he faces when he plays; ≈0.8 m
// of horn at his size).
// Render-only life (createJaytechSecondary): the two long antennae trailing off his head (spring chains).
import { vox } from '../../hero/model.js';
import { hash01 } from '../../core/rng.js';
import { B, Pt, hex, fighterMaterial } from '../shared/body.js';
import { ball, limbs, buildSquat } from '../shared/squat.js';
import { createChains } from '../shared/chains.js';

export const LC = {
  shell: hex('#d93a20'), shellD: hex('#a82a14'), shellL: hex('#ff6a3e'), belly: hex('#ffd9a8'), bellyD: hex('#e0b480'),
  claw: hex('#e8502a'), clawD: hex('#b43418'), antenna: hex('#c03018'), eye: hex('#16140f'), mouth: hex('#a85a66'),
  brass: hex('#e8b442'), brassD: hex('#b9872a'), rim: hex('#fff0b0'), pearl: hex('#f6f0e2'), dark: hex('#22242c'),
};
const mottle = (x, y, z) => (hash01(x * 3, y, z) < 0.12 ? LC.shellD : hash01(z, x, y * 5) < 0.08 ? LC.shellL : LC.shell);

/** Head (voxels of 3 cm, chin at y 0, facing +Z): the carapace, bead eyes up on their stalks, the antenna roots. */
export function head() {
  return [
    ball([0, 6, 0], [7.5, 6.2, 7], mottle),                             // the carapace
    ball([0, 2.8, 5.2], [3.6, 2.4, 2.4], LC.belly),                     // the pale mouth plate
    Pt([-2, 3, 7], [2, 4, 9], LC.mouth),                                // the grin, a mandible at each end
    Pt([-3, 2, 6], [-2, 3, 9], LC.mouth), Pt([2, 2, 6], [3, 3, 9], LC.mouth),
    B([-1, 9, 4], [1, 12, 8], LC.shellD),                               // the rostrum spike between the stalks
    B([-5, 10, 1], [-3, 15, 3], LC.shellD), B([3, 10, 1], [5, 15, 3], LC.shellD),   // the eye stalks
    B([-6, 14, 0], [-2, 18, 4], LC.eye), B([2, 14, 0], [6, 18, 4], LC.eye),         // bead eyes, a catch-light in each
    Pt([-5, 16, 1], [-4, 17, 3], 0xffffff), Pt([3, 16, 1], [4, 17, 3], 0xffffff),
    B([-4, 8, 4], [-2, 10, 7], LC.shellL), B([2, 8, 4], [4, 10, 7], LC.shellL),     // antenna roots (the chains carry on)
  ];
}

/** Body parts on the squat rig (voxels of 2.5 cm): segmented shell plates over a pale belly, the tail and its fan. */
function body() {
  const seg = (x, y, z) => (z > 4 && y < 3 && y > -8 && Math.abs(x + 0.5) < 5 ? ((y + 20) % 3 === 0 ? LC.bellyD : LC.belly)
    : y === -2 || y === 3 ? LC.shellD : mottle(x, y, z));
  const fan = (x, y, z) => (Math.abs(x + 0.5) + (z + 16) * 0.9 > 9.5 ? null : (x + 40) % 4 < 2 ? LC.shell : LC.shellD);
  const p = limbs({ arm: LC.shell, hand: LC.claw, leg: LC.shellD, foot: LC.shellD, sole: LC.eye, wide: true });
  p.handL = [ball([0, -2, 0], [4, 3.4, 3], LC.claw),                                // the crusher claw...
    B([-4, -8, -2], [-1, -3, 1], LC.claw), B([1, -7, -2], [4, -4, 1], LC.clawD)];   // ...and its two prongs
  p.handR = [B([-2, -3, -2], [2, 2, 2], LC.claw),                                   // the cutter: small, fit to the horn
    B([-2, -6, -1], [0, -3, 1], LC.claw), B([0, -5, -1], [2, -3, 1], LC.clawD)];
  return {
    spine: [ball([0, 1, 0.4], [8.6, 8.8, 7.6], seg),
      B([-3, -6, -12], [3, -1, -7], (x, y, z) => ((z + 12) % 3 === 0 ? LC.shellD : LC.shell)),   // the tail, tucked under
      B([-7, -8, -16], [7, -5, -11], fan)],                                                      // its fan
    chest: [B([-5, 3, -4], [5, 6, 5], mottle)],
    ...p,
  };
}

// ---------------------------------------------------------------- the saxophone (weapon space: origin = the grip, +Z = up the tube)
const SV = 0.02;
function saxGeo() {
  const tube = (x, y, z) => ((z + 10) % 8 === 0 ? LC.brassD : LC.brass);
  return vox([
    B([-2, -2, -10], [2, 2, 32], tube),                                             // the body tube, the grip at its middle
    B([-3, -3, -14], [3, 4, -10], LC.brassD),                                       // the bow
    B([-2, 3, -13], [2, 7, 6], tube),                                               // the bell tube, up the front
    B([-3, 4, 6], [3, 9, 10], LC.brass),                                            // the bell flares...
    B([-4, 5, 10], [4, 12, 15], (x, y, z) => (z > 13 ? LC.rim : LC.brass)),         // ...and opens up-forward
    Pt([-2, 6, 14], [2, 11, 15], LC.dark),                                          // the dark of its mouth
    B([-1, -1, 32], [1, 1, 36], LC.brassD),                                         // the neck...
    B([-1, 0, 36], [1, 2, 41], LC.dark),                                            // ...and the mouthpiece
    B([-3, -1, -6], [-2, 0, 26], LC.brassD), B([2, -1, -6], [3, 0, 26], LC.brassD), // the key rails
    ...[2, 6, 10, 14, 18, 22].map((z, k) => B([-1, 2, z], [1, 3, z + 2], k % 2 ? LC.pearl : LC.rim)),   // pearl keys
  ], SV, { jitter: 0.03, ao: 0.25 });
}
/** Sax model scale at his size, and its anchors in weapon space (m): the mouthpiece end (trail tip), the bow below the
 *  grip, and the bell's mouth [m along +Y, m along +Z] — where the electrical pulses leave the horn. */
export const SAX_SCALE = 0.8;
export const SAX = { tip: 41 * SV * SAX_SCALE, base: 0.1, butt: 14 * SV * SAX_SCALE, bell: [8.5 * SV * SAX_SCALE, 15 * SV * SAX_SCALE] };

export function createJaytechModel(rig) {
  const mat = fighterMaterial({ roughness: 0.75 });
  const { meshes, add } = buildSquat(rig, mat, body(), head());
  add(rig.joints.weapon, saxGeo(), 'sax', fighterMaterial({ roughness: 0.35, metalness: 0.5 }, 0.55, 0.8)).scale.setScalar(SAX_SCALE);
  return { meshes, material: mat };
}

// ---------------------------------------------------------------- secondary: the two antennae
const antSeg = (i, n) => vox([B([-1, -3, -1], [0, 0, 0], i === n - 1 ? LC.shellL : LC.antenna)], 0.02, { jitter: 0.04, ao: 0.2 });

export function createJaytechSecondary(scene, rig, mat) {
  const chains = createChains(scene, rig, mat);
  for (const s of [-1, 1])
    chains.add(rig.joints.head, { anchor: [s * 0.08, 0.28, 0.16], rest: [s * 0.35, 0.55, -1], n: 6, len: 0.065, stiff: 0.1, drag: 0.1, wind: 1.1, cone: 80, sway: 0.3, seg: antSeg });
  return { reset() { chains.reset(); }, update(dt) { chains.update(dt); } };
}
