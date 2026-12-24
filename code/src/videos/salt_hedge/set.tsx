// SET - "Salt Hedge": the Azamgarh kit (engine/kits/india) plus a row of thorny hedge bushes along the field edge.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Azamgarh, IndiaProps} from '../../engine/kits/india/azamgarh';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'ravi_salt/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** the thorn hedge: a continuous row of dense green bushes with brown thorns, running across the field edge */
const Hedge: React.FC = () => {
  const xs: number[] = [];
  for (let i = 0; i <= 24; i++) xs.push(-40.5 + i * 0.5);
  return (<group>{xs.map((x, i) => (
    <group key={i} position={[x, 0, -0.6]}>
      <mesh position={[0, 0.55, 0]} scale={[0.27, 0.55, 0.3]}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshStandardMaterial color={i % 3 ? '#3d5a2a' : '#4a6b33'} roughness={0.95} />
      </mesh>
      <mesh position={[0.1, 0.95, 0.12]} rotation={[0.5, 0.2, 0.7]}>
        <coneGeometry args={[0.035, 0.24, 5]} />
        <meshStandardMaterial color="#5b4a2e" roughness={0.8} />
      </mesh>
      <mesh position={[-0.08, 0.7, -0.14]} rotation={[-0.4, 0.5, -0.5]}>
        <coneGeometry args={[0.03, 0.2, 5]} />
        <meshStandardMaterial color="#5b4a2e" roughness={0.8} />
      </mesh>
    </group>))}</group>);
};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Azamgarh tod={tod} /><IndiaProps fx={st.fx} f={f} /><Hedge /></>);
export const SetAfter: React.FC<P> = () => null;
