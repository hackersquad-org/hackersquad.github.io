// JayTech — character entry (contract: src/chars/index.js).
import { JAYTECH_KIT } from './kit.js';

// 20×20 portrait: the antennae arcing out, bead eyes up on their stalks, the crimson carapace over the pale mouth plate
const FACE = [
  '.....A........A.....',
  '....A..........A....',
  '...A..KK....KK..A...',
  '...A.KKKK..KKKK.A...',
  '..A..KwKK..KwKK..A..',
  '..A...SS....SS...A..',
  '.A....SS....SS....A.',
  '......SSSSSSSS......',
  '....SSSSSSSSSSSS....',
  '...SSSSSSSSSSSSSS...',
  '..SSSDSSSSSSSSDSSS..',
  '..SSSSSSSSSSSSSSSS..',
  '..SSSSSSSSSSSSSSSS..',
  '..SSBBBBBBBBBBBBSS..',
  '...SBBMMBBBBMMBBS...',
  '...SBBBBBBBBBBBBS...',
  '....BBMMMMMMMMBB....',
  '.....BBBBBBBBBB.....',
  '...DDSSSSSSSSSSDD...',
  '..DDDDSSSSSSSSDDDD..',
];
const PAL = { A: '#e8502a', K: '#16140f', w: '#ffffff', S: '#d93a20', D: '#a82a14', B: '#ffd9a8', M: '#a85a66' };

export const JAYTECH = {
  id: 'jaytech',
  name: 'JayTech', role: 'The Live Wire', tag: 'JAYTECH',
  motto: 'Every note hits like lightning',
  weapon: 'Electric Saxophone',
  bio: ['A lobster with a brass saxophone and an amp he never turns down: crimson shell, bead eyes on stalks, a crusher claw on the left — the right one stays neat for the keys.',
    'He never swings the horn; he plays it. Every phrase leaves the bell as an electrical pulse down the lane, and when he really holds a note the whole ring lights up.'],
  stats: { atk: 4, def: 3, speed: 3, range: 5 }, musou: { name: 'Storm Solo', desc: 'Four shock chords pen the crowd in, saxophones and lightning rain down, then the thunderclap.' }, accent: '#5ecfff',
  lines: {
    intro: 'Mic check? No. Sax check. One, two — *bzzzt*.',
    intros: { defense: 'This set goes out to the village. Wolves, you\'re not on the list.' },
    musouEnd: 'That one went out to the whole warehouse.',
    musouEnds: { defense: 'That one went out to the whole valley.' },
    copy: ['Full volume', 'Feel the current'],
  },
  portrait: { face: FACE, pal: PAL },
  kit: JAYTECH_KIT,
};
