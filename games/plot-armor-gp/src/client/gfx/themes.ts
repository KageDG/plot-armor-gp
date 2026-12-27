import * as THREE from 'three';
export interface Theme {
  sun: [number, number, number]; sunCol: string; sunInt: number; hemiSky: string; hemiGround: string; hemiInt: number; env: number;
  top: string; mid: string; hor: string; glow: string; cloud: string; cloudSh: string; cover: number; stars: number; m1: string; m2: string; m3: string; mAmp: number; peak: number; city: number;
  fog: string; near: number; far: number; rim: string; rimS: number; exposure: number; bloom: number; tint: [number, number, number]; sat: number;
  road: string; road2: string; line: string; kerbA: string; kerbB: string; edge: string; wet: number; wallA: string; wallB: string; wallGlow: number; shoulder: string;
  air: 'petals' | 'rain' | 'embers' | 'feathers'; pad: string; dark: boolean;
}
export const THEMES: Theme[] = [
  { sun: [0.55, 0.62, 0.42], sunCol: '#fff0d0', sunInt: 3.3, hemiSky: '#b7d6ff', hemiGround: '#c98fb0', hemiInt: 1.35, env: 0.8,
    top: '#2f7fe0', mid: '#7cc0f7', hor: '#ffe3ea', glow: '#fff3cf', cloud: '#ffffff', cloudSh: '#b9c6ee', cover: 0.52, stars: 0, m1: '#a9c4ea', m2: '#86acd4', m3: '#6f9fb4', mAmp: 0.09, peak: 1, city: 0,
    fog: '#cfe0f4', near: 60, far: 430, rim: '#fff0d8', rimS: 0.6, exposure: 1.02, bloom: 0.5, tint: [1.02, 1.0, 1.01], sat: 1.12,
    road: '#8d8899', road2: '#a7a0ae', line: '#fff7ea', kerbA: '#f0503c', kerbB: '#fff7ee', edge: '#e9dccb', wet: 0, wallA: '#d8442f', wallB: '#fff2e2', wallGlow: 0, shoulder: '#d9c3a0', air: 'petals', pad: '#ffb02e', dark: false },
  { sun: [-0.4, 0.55, 0.5], sunCol: '#cfd6ff', sunInt: 2.3, hemiSky: '#a9a4ff', hemiGround: '#ff9fd0', hemiInt: 1.5, env: 1.0,
    top: '#0a0b2e', mid: '#2a1d6b', hor: '#d4478f', glow: '#ff9ac8', cloud: '#7a4fb8', cloudSh: '#1f1a52', cover: 0.45, stars: 1, m1: '#4a2f86', m2: '#33246a', m3: '#211b4d', mAmp: 0.02, peak: 0, city: 1,
    fog: '#4a2a78', near: 50, far: 400, rim: '#ff7ad0', rimS: 1.1, exposure: 1.12, bloom: 1.0, tint: [1.0, 0.98, 1.06], sat: 1.15,
    road: '#4a4d74', road2: '#5c6090', line: '#7ff4ff', kerbA: '#ff3f8f', kerbB: '#3fe4ff', edge: '#7ff4ff', wet: 1, wallA: '#23264a', wallB: '#2f3464', wallGlow: 1.6, shoulder: '#4a4c80', air: 'rain', pad: '#3ff0ff', dark: true },
  { sun: [-0.62, 0.4, -0.3], sunCol: '#ffdcb4', sunInt: 3.4, hemiSky: '#c9b0ee', hemiGround: '#ff9a70', hemiInt: 1.6, env: 0.7,
    top: '#2a1440', mid: '#8a2f55', hor: '#ff9a4a', glow: '#ffe08a', cloud: '#ff9a78', cloudSh: '#4a2048', cover: 0.6, stars: 0.35, m1: '#8f3d56', m2: '#5f2a48', m3: '#3a1b38', mAmp: 0.14, peak: 2, city: 0,
    fog: '#a8485a', near: 55, far: 400, rim: '#ffb060', rimS: 1.0, exposure: 1.08, bloom: 0.85, tint: [1.04, 0.99, 0.98], sat: 1.12,
    road: '#83778c', road2: '#9a8a98', line: '#ffd9a0', kerbA: '#ff7a1f', kerbB: '#3a2834', edge: '#ffb060', wet: 0, wallA: '#3a2834', wallB: '#4d3542', wallGlow: 0.9, shoulder: '#94686a', air: 'embers', pad: '#ffe04a', dark: true },
  { sun: [0.35, 0.6, -0.55], sunCol: '#fff2dc', sunInt: 3.2, hemiSky: '#c9d4ff', hemiGround: '#ffd9e8', hemiInt: 1.25, env: 0.65,
    top: '#3f6fe8', mid: '#8fb4ff', hor: '#ffd9ec', glow: '#fff6d8', cloud: '#ffffff', cloudSh: '#c3b8f2', cover: 0.62, stars: 0.12, m1: '#dcd6ff', m2: '#e9ddff', m3: '#f6e8ff', mAmp: 0.05, peak: 0, city: 0,
    fog: '#e0dcfb', near: 80, far: 480, rim: '#ffffff', rimS: 0.7, exposure: 1.0, bloom: 0.55, tint: [1.01, 1.0, 1.03], sat: 1.12,
    road: '#efe6f5', road2: '#ddd0ee', line: '#ffb93e', kerbA: '#ffc93c', kerbB: '#ffffff', edge: '#ffc93c', wet: 0, wallA: '#ffffff', wallB: '#ffe9a8', wallGlow: 0.35, shoulder: '#cfc0ea', air: 'feathers', pad: '#ff6fc0', dark: false },
];
export const col = (h: string) => new THREE.Color(h);
