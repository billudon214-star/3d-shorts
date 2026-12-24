// CAMERA - "Salt Hedge": one continuous take per location; cuts only where the location changes.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {NOTICE, DESK, DESK_H} from '../../engine/kits/india/indiaData';
const [dx, , dz] = DESK;
export const PROPS: Props = {
  notice: [[NOTICE[0] - 0.05, 1.55, NOTICE[2] + 0.1], [0.72, 0.62, 0.08]],
  money: [[dx + 0.3, DESK_H + 0.04, dz + 0.25], [0.28, 0.05, 0.16]],
  register: [[dx + 0.1, DESK_H + 0.04, dz + 0.05], [0.4, 0.05, 0.28]],
  hedge: [[-34.5, 0.7, -0.6], [6.5, 0.8, 0.5]],
};
export const TAKES: Take[] = [
  {name: 'notice', why: 'Lalbihari at the notice board: the 4,000 km hedge, the 1840s salt tax', keys: [
    K(R.hook, 'lalbihari', 'MS', 8, 4, 38, {push: 1.06}),
    K(R.wall, 'lalbihari', 'MCU', 4, 3, 36, {move: 'dolly', lead: 0.25, dur: 0.7, push: 1.04}),
    K(R.salt, ['lalbihari', 'prop:notice'], 'MS', 18, 6, 38, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.03}),
    K(R.year, 'lalbihari', 'MS', 10, 4, 38, {push: 1.04})]},
  {name: 'desk', why: 'the tehsil desk: the villager pays the tax, close on the money', keys: [
    K(R.tax, ['babu', 'chacha'], 'MS', -6, 6, 40, {push: 1.04}),
    K(R.carry, 'prop:money', 'MCU', -8, 10, 40, {move: 'dolly', lead: 0.1, dur: 0.6, push: 1.05})]},
  {name: 'field', why: 'the thorn hedge across the field; the guard at his post', keys: [
    K(R.punjab, ['lalbihari', 'gramin6'], 'MS', 20, 4, 44, {push: 1.04}),
    K(R.hedge, 'prop:hedge', 'WS', -5, 8, 42, {move: 'arc', lead: 0.2, dur: 0.9, push: 1.04}),
    K(R.ise, ['gramin6', 'prop:hedge'], 'MS', 14, 5, 40, {push: 1.05}),
    K(R.pehra, 'gramin6', 'MCU', -12, 3, 36, {push: 1.06})]},
  {name: 'desk2', why: 'the record register: Salt Lakes taken, the hedge left to rot', keys: [
    K(R.y1879, ['babu', 'prop:register'], 'MS', 12, 8, 40, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04}),
    K(R.leave, 'prop:register', 'MCU', 2, 6, 36, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05}),
    K(R.gaayab, 'prop:register', 'MCU', 6, 10, 40, {push: 1.05})]},
  {name: 'notice2', why: 'back at the notice board: he turns to camera with the subscribe line', keys: [
    K(R.untold, 'lalbihari', 'MS', 6, 3, 38, {push: 1.05}),
    K(R.end, 'lalbihari', 'MCU', 0, 2, 36, {push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
