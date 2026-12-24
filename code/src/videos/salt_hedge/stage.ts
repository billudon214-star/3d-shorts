// STAGE - "Salt Hedge": Lalbihari narrates in Azamgarh: the notice board, the tehsil desk, and the field where the hedge grows.
// Scenes are grouped by LOCATION so the camera takes stay continuous; frames are real frames (voice time x 30).
import {TOTAL, shotAt, T, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {IndiaFx} from '../../engine/kits/india/azamgarh';
import {DESK} from '../../engine/kits/india/indiaData';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: IndiaFx};

const F = (s: number) => Math.round(s * 30);
/** frame at which word n of `word` inside beat `shot` starts */
const w = (shot: string, word: string, n = 1) => F(T(shot, word, n));
const k01 = (f: number, a: number, b: number) => Math.min(1, Math.max(0, (f - a) / Math.max(1, b - a)));
const ease = (t: number) => t * t * (3 - 2 * t);

const SCENE: Record<string, string> = {hook: 'notice', kilo: 'notice', wall: 'notice', salt: 'notice', year: 'notice',
  tax: 'desk', carry: 'desk', punjab: 'field', hedge: 'field', great: 'field', ye: 'field', height: 'field', ise: 'field', guards: 'field', pehra: 'field',
  y1879: 'desk2', leave: 'desk2', gaayab: 'desk2', untold: 'notice2', end: 'notice2'};

/** background life on the road by the notice board: two villagers always walking (bg: true) */
function bgWalkers(f: number, P: PersonP[]) {
  const a = ((f * 0.045) % 40) - 20, b = 18 - ((f * 0.04 + 13) % 40);
  P.push({who: 'gramin4', p: [a, 0, -4.5], act: 'walk', bg: true});
  P.push({who: 'gramin5', p: [b, 0, -5.5], act: 'walk', bg: true});
}

export function stage(f: number): Stage {
  const P: PersonP[] = [], fx: IndiaFx = {}, sc = SCENE[shotAt(f).name] ?? 'notice';
  const [dx, , dz] = DESK, BABU: V3 = [dx, 0, dz - 0.74], CHACHA: V3 = [dx - 0.7, 0, dz + 0.95];
  switch (sc) {
    case 'notice': case 'notice2': {   // at the notice board, presenting to camera
      P.push({who: 'lalbihari', p: [3.55, 0, 2.3], ...seq(f, [[0, 'wave', 'happy'], [w('kilo', 'beech-beech') - 3, 'point', 'smirk'],
        [w('wall', 'deewar'), 'talk', 'neutral'], [w('salt', 'rokne'), 'shrug', 'smug'], [w('year', '1840'), 'talk', 'neutral'],
        [w('untold', 'untold'), 'present', 'proud'], [w('end', 'mein') , 'point', 'grin']]), gaze: 'cam'});
      // background walkers removed: they clipped the shop buildings behind the notice board
      break;
    }
    case 'desk': case 'desk2': {   // the tehsil desk: babu at the register; a villager pays the tax in the first half
      P.push({who: 'babu', p: BABU, sit: true, ...seq(f, [[0, 'think', 'neutral'], [w('y1879', '1879'), 'talk', 'smirk'], [w('leave', 'toh'), 'proud', 'smug']]),
        gaze: [dx + 0.1, 0.8, dz]});
      if (sc === 'desk') P.push({who: 'chacha', p: CHACHA, ...seq(f, [[0, 'idle', 'smirk'], [w('tax', 'tax'), 'present', 'smirk'], [w('carry', 'isliye'), 'idle', 'worried']]),
        gaze: [dx - 0.2, 1.0, dz]});
      fx.money = sc === 'desk' ? k01(f, w('tax', 'tax') - 2, w('carry', 'isliye')) : 0;
      fx.moneyX = 0.45 * ease(k01(f, w('tax', 'tax'), w('carry', 'isliye')));
      fx.register = sc === 'desk2' ? k01(f, w('y1879', '1879'), w('y1879', '1879') + 14) : 0;
      break;
    }
    case 'field': {   // the hedge: Lalbihari points at it, the guard keeps watch
      P.push({who: 'lalbihari', p: [-34.5, 0, 3.8], ...seq(f, [[0, 'talk', 'neutral'], [w('great', 'Hedge'), 'point', 'proud'],
        [w('ise', 'ise'), 'present', 'smirk'], [w('pehra', 'pehra'), 'hold', 'tired']]), gaze: 'cam'});
      P.push({who: 'gramin6', p: [-38.3, 0, 1.6], ...seq(f, [[0, 'hold', 'neutral'], [w('guards', 'guards'), 'proud', 'smug'], [w('pehra', 'pehra') + 10, 'hold', 'tired']]),
        gaze: [-34.5, 1.2, 3.8]});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0, fx};
}
