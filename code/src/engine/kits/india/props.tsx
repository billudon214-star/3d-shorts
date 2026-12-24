// Universal Indian & Everyday Studio Props Kit (engine v3):
// Physically accurate, cel-shaded 3D toon props with clean ink styling and 9:16-safe dimensions.
// Built to eliminate primitive stand-ins (NO glowing cylinders for tea, NO opaque white spheres for steam,
// NO syringes balancing on needles, NO elongated church crosses for medical/bodyguard, NO edge-clipped boards).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';

const INK = '#241726';
const FONT = '"Archivo Black", Impact, sans-serif';
type V3 = [number, number, number];

// ---------- cached procedural Canvas2D textures ----------
const TEX_CACHE = new Map<string, THREE.CanvasTexture>();
function mkTex(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void): THREE.CanvasTexture {
  const hit = TEX_CACHE.get(key);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  TEX_CACHE.set(key, t);
  return t;
}

/** Soft, translucent rising S-curve steam wisp texture (NEVER opaque white spheres/balls!) */
function steamWispTex(): THREE.CanvasTexture {
  return mkTex('prop:steam_wisp_v1', 128, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const drawRibbon = (ox: number, amp: number, width: number, alpha: number) => {
      const grad = g.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0.0, `rgba(255,252,248,0)`);
      grad.addColorStop(0.22, `rgba(255,252,248,${alpha})`);
      grad.addColorStop(0.68, `rgba(255,252,248,${alpha * 0.65})`);
      grad.addColorStop(1.0, `rgba(255,252,248,0)`);
      g.strokeStyle = grad;
      g.lineWidth = width;
      g.beginPath();
      for (let i = 0; i <= 24; i++) {
        const u = i / 24;
        const y = h - u * h;
        const x = ox + Math.sin(u * Math.PI * 2.1) * amp * (0.4 + 0.6 * u);
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
    };
    drawRibbon(w * 0.5, 16, 18, 0.42);
    drawRibbon(w * 0.5, 16, 9, 0.55);
  });
}

function boardTex(key: string, title: string, subtitle?: string, lines: string[] = [], variant: 'clinic' | 'chalk' | 'shop' | 'cta' | 'xray' = 'clinic'): THREE.CanvasTexture {
  return mkTex(`prop:board:${key}:${title}:${subtitle ?? ''}:${lines.join('|')}:${variant}`, 640, 480, (g, w, h) => {
    const palettes = {
      clinic: {bg: '#f7f4eb', border: '#24586a', header: '#24586a', titleCol: '#ffffff', text: '#241726', accent: '#d0462e'},
      chalk:  {bg: '#23322c', border: '#a87442', header: '#1b2722', titleCol: '#f6e7b8', text: '#f4f0e4', accent: '#f2b234'},
      shop:   {bg: '#f6d24c', border: '#b82824', header: '#b82824', titleCol: '#ffffff', text: '#241726', accent: '#1f4e78'},
      cta:    {bg: '#d62828', border: '#ffffff', header: '#b51e1e', titleCol: '#ffffff', text: '#fff5d6', accent: '#ffd166'},
      xray:   {bg: '#0e1e36', border: '#46b8e8', header: '#163154', titleCol: '#7ce0ff', text: '#d8f3ff', accent: '#ff5252'},
    };
    const P = palettes[variant];
    g.fillStyle = P.bg;
    g.fillRect(0, 0, w, h);
    g.lineWidth = 14;
    g.strokeStyle = P.border;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.lineWidth = 5;
    g.strokeStyle = INK;
    g.strokeRect(3, 3, w - 6, h - 6);

    const fit = (txt: string, maxW: number, startSz: number) => {
      let sz = startSz;
      g.font = `900 ${sz}px ${FONT}`;
      while (g.measureText(txt).width > maxW && sz > 16) {
        sz -= 2;
        g.font = `900 ${sz}px ${FONT}`;
      }
      return sz;
    };

    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (variant === 'cta') {
      fit(title, w - 96, 86);
      g.fillStyle = P.titleCol;
      g.fillText(title, w / 2, subtitle ? h * 0.42 : h * 0.52);
      if (subtitle) {
        fit(subtitle, w - 96, 40);
        g.fillStyle = P.accent;
        g.fillText(subtitle, w / 2, h * 0.72);
      }
      return;
    }

    // Header bar
    g.fillStyle = P.header;
    g.fillRect(17, 17, w - 34, 96);
    fit(title, w - 84, 52);
    g.fillStyle = P.titleCol;
    g.fillText(title, w / 2, 67);

    let y = 165;
    if (subtitle) {
      fit(subtitle, w - 84, 34);
      g.fillStyle = P.accent;
      g.fillText(subtitle, w / 2, y);
      y += 58;
    }
    g.fillStyle = P.text;
    for (const ln of lines.slice(0, 4)) {
      fit(ln, w - 92, 32);
      g.fillText(ln, w / 2, y);
      y += 54;
    }
  });
}

// ============================================================================
// 1. ANIMATED WISPY STEAM RIBBONS (reusable for chai, coffee, dal, khichdi, soup)
// ============================================================================
export const SteamRibbons: React.FC<{position?: V3; frame?: number; scale?: number; intensity?: number}> = ({
  position = [0, 0, 0],
  frame = 0,
  scale = 1,
  intensity = 1,
}) => {
  const tex = useMemo(() => steamWispTex(), []);
  const t = frame / 30;
  const wisps = [
    {ox: -0.022, oz: 0.0, phase: 0.0, speed: 0.9, h: 0.19, w: 0.075},
    {ox: 0.018, oz: 0.008, phase: 1.7, speed: 1.15, h: 0.17, w: 0.068},
    {ox: 0.0, oz: -0.008, phase: 3.1, speed: 0.78, h: 0.21, w: 0.082},
  ];
  return (
    <group position={position} scale={scale}>
      {wisps.map((w, i) => {
        const cycle = (t * w.speed + w.phase) % 1;
        const rise = cycle * 0.09;
        const sway = Math.sin(t * 2.6 + w.phase) * 0.012;
        const alpha = Math.sin(cycle * Math.PI) * 0.78 * intensity;
        return (
          <mesh key={i} position={[w.ox + sway, w.h * 0.45 + rise, w.oz]} rotation={[0, i * 0.55, 0]}>
            <planeGeometry args={[w.w, w.h]} />
            <meshBasicMaterial map={tex} transparent opacity={alpha} depthWrite={false} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

// ============================================================================
// 2. AUTHENTIC INDIAN CHAI CUP (Kulhad / Cutting Chai Glass / Ceramic Mug)
// ============================================================================
export const ChaiCup: React.FC<{
  position?: V3;
  rotation?: V3;
  scale?: number;
  variant?: 'kulhad' | 'cutting' | 'mug';
  hot?: boolean;
  frame?: number;
  saucer?: boolean;
}> = ({position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, variant = 'kulhad', hot = true, frame = 0, saucer = false}) => {
  const matClay = useMemo(() => lookToon('#c66d3e'), []);
  const matClayRim = useMemo(() => lookToon('#b0582c'), []);
  const matTea = useMemo(() => lookToon('#a86332'), []);
  const matFoam = useMemo(() => lookToon('#d8a675'), []);
  const matGlass = useMemo(() => new THREE.MeshStandardMaterial({color: '#e8f4f8', transparent: true, opacity: 0.42, roughness: 0.15}), []);
  const matMug = useMemo(() => lookToon('#f4efe2'), []);
  const matBand = useMemo(() => lookToon('#d85a32'), []);

  const h = variant === 'cutting' ? 0.105 : variant === 'mug' ? 0.11 : 0.10;
  const rTop = variant === 'cutting' ? 0.036 : variant === 'mug' ? 0.044 : 0.041;
  const rBot = variant === 'cutting' ? 0.024 : variant === 'mug' ? 0.038 : 0.025;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {saucer && (
        <mesh position={[0, 0.008, 0]} material={matMug}>
          <cylinderGeometry args={[rTop * 1.65, rBot * 1.25, 0.014, 20]} />
        </mesh>
      )}
      {variant === 'kulhad' && (
        <>
          {/* Tapered terracotta clay kulhad */}
          <mesh position={[0, h / 2 + 0.004, 0]} material={matClay}>
            <cylinderGeometry args={[rTop, rBot, h, 20]} />
          </mesh>
          {/* Characteristic rolled kulhad lip & decorative clay ridge */}
          <mesh position={[0, h + 0.002, 0]} rotation={[Math.PI / 2, 0, 0]} material={matClayRim}>
            <torusGeometry args={[rTop, 0.0045, 10, 22]} />
          </mesh>
          <mesh position={[0, h * 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} material={matClayRim}>
            <torusGeometry args={[rTop * 0.93, 0.0028, 8, 22]} />
          </mesh>
        </>
      )}
      {variant === 'cutting' && (
        <>
          {/* Inner masala chai liquid inside fluted cutting glass */}
          <mesh position={[0, h * 0.44 + 0.008, 0]} material={matTea}>
            <cylinderGeometry args={[rTop * 0.86, rBot * 0.86, h * 0.74, 16]} />
          </mesh>
          {/* Fluted transparent glass outer shell (12-sided for classic cutting chai facets) */}
          <mesh position={[0, h / 2 + 0.004, 0]} material={matGlass}>
            <cylinderGeometry args={[rTop, rBot, h, 12]} />
          </mesh>
          <mesh position={[0, 0.010, 0]} material={matGlass}>
            <cylinderGeometry args={[rBot * 1.02, rBot, 0.016, 12]} />
          </mesh>
        </>
      )}
      {variant === 'mug' && (
        <>
          <mesh position={[0, h / 2 + 0.004, 0]} material={matMug}>
            <cylinderGeometry args={[rTop, rBot, h, 20]} />
          </mesh>
          <mesh position={[0, h * 0.54, 0]} material={matBand}>
            <cylinderGeometry args={[rTop * 0.99, rTop * 0.97, 0.018, 20]} />
          </mesh>
          {/* Curved C-handle */}
          <mesh position={[rTop + 0.012, h * 0.54, 0]} rotation={[0, 0, -Math.PI / 2]} material={matMug}>
            <torusGeometry args={[0.026, 0.0065, 10, 18, Math.PI]} />
          </mesh>
        </>
      )}
      {/* Masala chai liquid meniscus + frothy highlight on top */}
      <mesh position={[0, h - 0.008, 0]} material={matTea}>
        <cylinderGeometry args={[rTop * 0.88, rTop * 0.85, 0.008, 18]} />
      </mesh>
      <mesh position={[0.006, h - 0.003, 0.004]} rotation={[-Math.PI / 2, 0, 0]} material={matFoam}>
        <circleGeometry args={[rTop * 0.34, 14]} />
      </mesh>
      {/* Natural translucent rising steam ribbons */}
      {hot && <SteamRibbons position={[0, h + 0.005, 0]} frame={frame} scale={1.15} />}
    </group>
  );
};

// ============================================================================
// 3. OTHER BEVERAGES (Water / Juice / Lassi / Coffee / Soda Glass)
// ============================================================================
export const BeverageGlass: React.FC<{
  position?: V3;
  scale?: number;
  drink?: 'water' | 'juice' | 'lassi' | 'soda' | 'coffee';
  straw?: boolean;
}> = ({position = [0, 0, 0], scale = 1, drink = 'water', straw = false}) => {
  const colors = {water: '#bfe8f7', juice: '#f49b24', lassi: '#faf2dc', soda: '#4a2216', coffee: '#5a321e'};
  const matLiquid = useMemo(() => lookToon(colors[drink]), [drink]);
  const matGlass = useMemo(() => new THREE.MeshStandardMaterial({color: '#eef8fc', transparent: true, opacity: 0.36, roughness: 0.12}), []);
  const matStraw = useMemo(() => lookToon('#e04638'), []);
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.068, 0]} material={matLiquid}>
        <cylinderGeometry args={[0.033, 0.025, 0.112, 18]} />
      </mesh>
      <mesh position={[0, 0.075, 0]} material={matGlass}>
        <cylinderGeometry args={[0.037, 0.028, 0.142, 18]} />
      </mesh>
      {straw && (
        <mesh position={[0.012, 0.115, 0]} rotation={[0, 0, -0.22]} material={matStraw}>
          <cylinderGeometry args={[0.0035, 0.0035, 0.17, 10]} />
        </mesh>
      )}
    </group>
  );
};

// ============================================================================
// 4. INDIAN ALUMINIUM CHAI KETTLE (Tapri Ketli)
// ============================================================================
export const ChaiKettle: React.FC<{position?: V3; rotation?: V3; scale?: number; hot?: boolean; frame?: number}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  hot = true,
  frame = 0,
}) => {
  const matMetal = useMemo(() => lookToon('#c4ccd4'), []);
  const matDark = useMemo(() => lookToon('#3a3e46'), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Kettle body */}
      <mesh position={[0, 0.085, 0]} material={matMetal}>
        <cylinderGeometry args={[0.072, 0.095, 0.16, 20]} />
      </mesh>
      {/* Domed lid + knob */}
      <mesh position={[0, 0.17, 0]} material={matMetal}>
        <cylinderGeometry args={[0.052, 0.074, 0.024, 20]} />
      </mesh>
      <mesh position={[0, 0.194, 0]} material={matDark}>
        <sphereGeometry args={[0.016, 12, 10]} />
      </mesh>
      {/* Angled pouring spout */}
      <mesh position={[0.095, 0.105, 0]} rotation={[0, 0, -0.72]} material={matMetal}>
        <cylinderGeometry args={[0.012, 0.022, 0.12, 12]} />
      </mesh>
      {/* Top arched carrying handle */}
      <mesh position={[0, 0.175, 0]} material={matDark}>
        <torusGeometry args={[0.088, 0.008, 10, 20, Math.PI]} />
      </mesh>
      {hot && <SteamRibbons position={[0.135, 0.15, 0]} frame={frame} scale={0.9} />}
    </group>
  );
};

// ============================================================================
// 5. MEDICAL SYRINGE (Physically grounded: lies flat on tray or held at angle, NEVER balanced upright on needle!)
// ============================================================================
export const MedicalSyringe: React.FC<{
  position?: V3;
  rotation?: V3;
  scale?: number;
  onTray?: boolean;
  liquidColor?: string;
}> = ({position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, onTray = true, liquidColor = '#66c7e8'}) => {
  const matBarrel = useMemo(() => new THREE.MeshStandardMaterial({color: '#eef6fa', transparent: true, opacity: 0.65, roughness: 0.2}), []);
  const matLiquid = useMemo(() => lookToon(liquidColor), [liquidColor]);
  const matPlunger = useMemo(() => lookToon('#34689a'), []);
  const matSteel = useMemo(() => lookToon('#bcc4cc'), []);
  const matTray = useMemo(() => lookToon('#cfd8e0'), []);

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {onTray && (
        <mesh position={[0, 0.012, 0]} material={matTray}>
          <boxGeometry args={[0.34, 0.018, 0.18]} />
        </mesh>
      )}
      {/* Syringe oriented horizontally along X (lying naturally, never standing on needle!) */}
      <group position={[0, onTray ? 0.042 : 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        {/* Barrel */}
        <mesh position={[0, 0, 0]} material={matBarrel}>
          <cylinderGeometry args={[0.019, 0.019, 0.14, 16]} />
        </mesh>
        {/* Medicine inside barrel */}
        <mesh position={[0, -0.02, 0]} material={matLiquid}>
          <cylinderGeometry args={[0.0155, 0.0155, 0.082, 16]} />
        </mesh>
        {/* Finger flange */}
        <mesh position={[0, 0.072, 0]} material={matPlunger}>
          <boxGeometry args={[0.068, 0.008, 0.036]} />
        </mesh>
        {/* Plunger rod + thumb pad */}
        <mesh position={[0, 0.105, 0]} material={matPlunger}>
          <cylinderGeometry args={[0.007, 0.007, 0.07, 10]} />
        </mesh>
        <mesh position={[0, 0.142, 0]} material={matPlunger}>
          <cylinderGeometry args={[0.022, 0.022, 0.008, 16]} />
        </mesh>
        {/* Needle hub + fine steel needle */}
        <mesh position={[0, -0.082, 0]} material={matPlunger}>
          <cylinderGeometry args={[0.008, 0.013, 0.024, 12]} />
        </mesh>
        <mesh position={[0, -0.125, 0]} material={matSteel}>
          <cylinderGeometry args={[0.0022, 0.0028, 0.068, 8]} />
        </mesh>
      </group>
    </group>
  );
};

// ============================================================================
// 6. FIRST AID KIT (Equal-armed medical '+' cross, clean seated base, zero shadow bleed)
// ============================================================================
export const FirstAidKit: React.FC<{position?: V3; rotation?: V3; scale?: number}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const matBox = useMemo(() => lookToon('#f7f5f0'), []);
  const matRed = useMemo(() => lookToon('#d6302a'), []);
  const matTrim = useMemo(() => lookToon('#d4dce2'), []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main white medical case (lifted 0.004m to avoid coplanar shadow bleed) */}
      <mesh position={[0, 0.114, 0]} material={matBox}>
        <boxGeometry args={[0.32, 0.22, 0.13]} />
      </mesh>
      {/* Top carrying handle */}
      <mesh position={[0, 0.238, 0]} material={matRed}>
        <boxGeometry args={[0.11, 0.024, 0.024]} />
      </mesh>
      {/* Side clasp latches */}
      {[-0.10, 0.10].map((x, i) => (
        <mesh key={i} position={[x, 0.226, 0.04]} material={matTrim}>
          <boxGeometry args={[0.032, 0.022, 0.024]} />
        </mesh>
      ))}
      {/* Equal-armed medical '+' cross (front & back, NEVER an elongated church cross!) */}
      <mesh position={[0, 0.114, 0.068]} material={matRed}>
        <boxGeometry args={[0.105, 0.034, 0.008]} />
      </mesh>
      <mesh position={[0, 0.114, 0.068]} material={matRed}>
        <boxGeometry args={[0.034, 0.105, 0.008]} />
      </mesh>
    </group>
  );
};

// ============================================================================
// 7. BODYGUARD SHIELD EMBLEM (Protective shield + equal-armed medical plus — NEVER a church cross!)
// ============================================================================
export const BodyguardShield: React.FC<{position?: V3; rotation?: V3; scale?: number; color?: string; accent?: string}> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  color = '#1e5aa8',
  accent = '#f4b834',
}) => {
  const matMain = useMemo(() => lookToon(color), [color]);
  const matRim = useMemo(() => lookToon(accent), [accent]);
  const matWhite = useMemo(() => lookToon('#ffffff'), []);
  const shieldGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.42);
    s.lineTo(0.32, 0.30);
    s.quadraticCurveTo(0.34, -0.08, 0, -0.44);
    s.quadraticCurveTo(-0.34, -0.08, -0.32, 0.30);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {depth: 0.06, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.016, bevelSegments: 3});
  }, []);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh geometry={shieldGeo} material={matRim} position={[0, 0, -0.03]} scale={[1.08, 1.08, 0.85]} />
      <mesh geometry={shieldGeo} material={matMain} position={[0, 0, -0.01]} />
      {/* Equal-armed medical '+' badge centered on shield */}
      <mesh position={[0, 0.02, 0.068]} material={matWhite}>
        <boxGeometry args={[0.20, 0.065, 0.016]} />
      </mesh>
      <mesh position={[0, 0.02, 0.068]} material={matWhite}>
        <boxGeometry args={[0.065, 0.20, 0.016]} />
      </mesh>
    </group>
  );
};

// ============================================================================
// 8. HOSPITAL IV STAND (Complete with hanging saline bottle, drip chamber & tube)
// ============================================================================
export const HospitalIVStand: React.FC<{position?: V3; scale?: number}> = ({position = [0, 0, 0], scale = 1}) => {
  const matSteel = useMemo(() => lookToon('#b6c0c8'), []);
  const matBag = useMemo(() => new THREE.MeshStandardMaterial({color: '#d8f2fc', transparent: true, opacity: 0.72, roughness: 0.2}), []);
  const matCap = useMemo(() => lookToon('#2c78b8'), []);
  return (
    <group position={position} scale={scale}>
      {/* 4-legged wheeled base */}
      <mesh position={[0, 0.04, 0]} material={matSteel}>
        <boxGeometry args={[0.38, 0.028, 0.036]} />
      </mesh>
      <mesh position={[0, 0.04, 0]} material={matSteel}>
        <boxGeometry args={[0.036, 0.028, 0.38]} />
      </mesh>
      {/* Vertical pole */}
      <mesh position={[0, 0.92, 0]} material={matSteel}>
        <cylinderGeometry args={[0.016, 0.020, 1.76, 12]} />
      </mesh>
      {/* Top hook crossbar */}
      <mesh position={[0, 1.78, 0]} material={matSteel}>
        <boxGeometry args={[0.26, 0.018, 0.018]} />
      </mesh>
      {/* Hanging saline bottle + blue cap + drip tube */}
      <mesh position={[0.10, 1.62, 0]} material={matBag}>
        <cylinderGeometry args={[0.044, 0.040, 0.19, 14]} />
      </mesh>
      <mesh position={[0.10, 1.51, 0]} material={matCap}>
        <cylinderGeometry args={[0.016, 0.016, 0.03, 10]} />
      </mesh>
      <mesh position={[0.10, 1.24, 0]} material={matBag}>
        <cylinderGeometry args={[0.005, 0.005, 0.52, 8]} />
      </mesh>
    </group>
  );
};

// ============================================================================
// 9. 9:16-SAFE INFO / SHOP / X-RAY / CTA BOARD (Calibrated width so text NEVER crops off edges!)
// ============================================================================
export const SafeBoard: React.FC<{
  position?: V3;
  rotation?: V3;
  width?: number;
  height?: number;
  title: string;
  subtitle?: string;
  lines?: string[];
  variant?: 'clinic' | 'chalk' | 'shop' | 'cta' | 'xray';
  cacheKey?: string;
}> = ({position = [0, 1.35, 0], rotation = [0, 0, 0], width = 1.18, height = 0.88, title, subtitle, lines = [], variant = 'clinic', cacheKey = 'b'}) => {
  // Clamp width to 1.45 m max so standard 9:16 MCU/MS shots NEVER clip left/right edges
  const w = Math.min(1.45, width);
  const h = Math.min(1.15, height);
  const tex = useMemo(() => boardTex(cacheKey, title, subtitle, lines, variant), [cacheKey, title, subtitle, lines, variant]);
  const matFrame = useMemo(() => lookToon('#3a2e2a'), []);
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.025]} material={matFrame}>
        <boxGeometry args={[w + 0.05, h + 0.05, 0.04]} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
