// SOUND EFFECTS - "Salt Hedge": one cue per visible event, at 0.20-0.30 of the voice level (mixed by mix_sfx.py).
// Whooshes start 0.12 s before a cut; every other cue starts on the frame its action appears on screen.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
import {SHOT_REAL as R} from './timeline';
export const SFX: Sfx[] = [
  cue(0.6, 'pop', 'he waves hello to the camera', 0.3),
  cue(R.kilo + 0.2, 'tick', 'he points at the 4,000 km span', 0.25),
  cue(R.salt + 0.3, 'paper', 'the notice board: the salt tax reads out', 0.25),
  cue(R.year + 0.4, 'ding', 'the year 1840 is named', 0.25),
  cue(R.tax - 0.12, 'whoosh', 'cut to the tehsil desk', 0.3),
  cue(R.tax + 0.6, 'coins', 'the villager lays the tax money on the desk', 0.3),
  cue(R.tax + 1.4, 'slide', 'the coins slide across the desk', 0.25),
  cue(R.punjab - 0.12, 'whoosh', 'cut to the hedge in the field', 0.3),
  cue(R.great + 0.1, 'thud', 'The Great Hedge of India lands on screen', 0.25),
  cue(R.guards + 0.2, 'click', 'the guard takes his post', 0.25),
  cue(R.y1879 - 0.12, 'whoosh', 'cut to the register', 0.3),
  cue(R.y1879 + 1.2, 'stamp', 'the register is stamped shut', 0.3),
  cue(R.leave + 0.1, 'chime_down', 'the hedge is abandoned', 0.25),
  cue(R.gaayab + 0.1, 'pop_soft', 'the wall vanishes from history', 0.25),
  cue(R.untold - 0.12, 'whoosh', 'cut back to the notice board', 0.3),
];
