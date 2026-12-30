// 原建筑几何保持本地程序化；这里仅提供微尺度材质，不把整栋照片贴在方块上。
import * as THREE from 'three';
import { C } from './palette.js';

const textureCache = new Map();
let seed = 5529;
function random() {
  seed = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  seed ^= seed + Math.imul(seed ^ (seed >>> 7), 61 | seed);
  return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296;
}
function canvasTexture(kind, bump = false) {
  const key = `${kind}:${bump}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  const base = bump ? '#858585' : '#ecece8';
  ctx.fillStyle = base; ctx.fillRect(0, 0, c.width, c.height);

  if (['stone', 'sandstone'].includes(kind)) {
    ctx.lineWidth = 1.1;
    for (let row = 0; row < 18; row++) {
      const y = row * 30, offset = row % 2 ? 31 : 0;
      for (let col = -1; col < 6; col++) {
        const x = col * 64 + offset;
        ctx.fillStyle = bump ? `rgb(${118 + Math.floor(random() * 34)},${118 + Math.floor(random() * 34)},${118 + Math.floor(random() * 34)})` : `rgba(111,88,55,${0.025 + random() * 0.085})`;
        ctx.fillRect(x + 1, y + 1, 62, 28);
        if (!bump) { ctx.fillStyle = 'rgba(255,255,250,.26)'; ctx.fillRect(x + 2, y + 2, 60, 1); }
        ctx.strokeStyle = bump ? '#585858' : 'rgba(73,65,49,.15)';
        ctx.strokeRect(x, y, 64, 30);
      }
    }
  } else if (kind === 'marble') {
    for (let i = 0; i < 22; i++) {
      const x = random() * 256, y = random() * 512;
      ctx.beginPath(); ctx.moveTo(x - 70, y);
      ctx.bezierCurveTo(x - 18, y + 15, x + 35, y + 33, x + 65, y + 125);
      ctx.strokeStyle = bump ? 'rgba(98,98,98,.19)' : `rgba(117,128,136,${0.07 + random() * 0.07})`;
      ctx.lineWidth = random() * 1.6 + 0.3; ctx.stroke();
      if (!bump && i % 3 === 0) { ctx.strokeStyle = 'rgba(147,161,157,.14)'; ctx.lineWidth = 0.6; ctx.stroke(); }
    }
  } else if (kind === 'brick') {
    ctx.fillStyle = bump ? '#929292' : '#d5b4a1'; ctx.fillRect(0, 0, 256, 512);
    for (let row = 0; row < 20; row++) {
      const y = row * 27;
      for (let col = -1; col < 5; col++) {
        const x = col * 62 + (row % 2 ? -31 : 0);
        ctx.fillStyle = bump ? '#acacac' : `rgba(72,39,25,${0.11 + random() * 0.15})`;
        ctx.fillRect(x + 2, y + 2, 58, 23);
        if (!bump) { ctx.fillStyle = '#e8b297'; ctx.fillRect(x + 3, y + 3, 55, 1); }
      }
    }
  } else if (kind === 'tile') {
    ctx.fillStyle = bump ? '#7e7e7e' : '#c4cecc'; ctx.fillRect(0, 0, 256, 512);
    for (let row = 0; row < 24; row++) {
      const y = row * 21;
      ctx.strokeStyle = bump ? '#535353' : 'rgba(10,35,56,.44)'; ctx.lineWidth = 1.15;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
      for (let col = 0; col < 18; col++) {
        const x = col * 18 + (row % 2 ? 9 : 0);
        ctx.strokeStyle = bump ? '#b2b2b2' : 'rgba(233,243,231,.40)';
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 21); ctx.stroke();
        if (!bump) { ctx.strokeStyle = 'rgba(255,255,255,.19)'; ctx.beginPath(); ctx.moveTo(x + 1, y + 2); ctx.lineTo(x + 16, y + 2); ctx.stroke(); }
      }
    }
  } else if (kind === 'glass') {
    const grad = ctx.createLinearGradient(0, 0, 256, 512);
    grad.addColorStop(0, '#c8d7d5'); grad.addColorStop(0.28, '#718f9b'); grad.addColorStop(0.62, '#d0dcda'); grad.addColorStop(1, '#486b7a');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 256, 512);
    for (let row = 0; row < 32; row++) {
      const y = row * 16;
      ctx.fillStyle = bump ? '#b3b3b3' : 'rgba(220,241,231,.35)'; ctx.fillRect(0, y, 256, 1);
      for (let col = 0; col < 8; col++) {
        ctx.fillStyle = bump ? '#929292' : `rgba(223,238,218,${0.02 + random() * 0.13})`;
        ctx.fillRect(col * 32 + 1, y + 2, 30, 13);
      }
    }
    for (let x = 0; x < 256; x += 32) {
      ctx.fillStyle = bump ? '#c4c4c4' : 'rgba(215,231,227,.47)'; ctx.fillRect(x, 0, 1, 512);
    }
    ctx.fillStyle = bump ? '#c7c7c7' : 'rgba(255,255,255,.15)';
    ctx.beginPath(); ctx.moveTo(28, 512); ctx.lineTo(146, 0); ctx.lineTo(163, 0); ctx.lineTo(46, 512); ctx.fill();
  } else if (kind === 'metal') {
    for (let y = 0; y < 512; y++) {
      const v = 186 + Math.floor(random() * 34);
      ctx.fillStyle = bump ? `rgb(${v - 58},${v - 58},${v - 58})` : `rgba(78,86,91,${0.025 + random() * 0.12})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let x = 0; x < 256; x += 64) { ctx.fillStyle = bump ? '#9b9b9b' : 'rgba(244,248,239,.5)'; ctx.fillRect(x, 0, 1, 512); }
  } else if (kind === 'wood') {
    for (let i = 0; i < 140; i++) {
      const x = random() * 256, y = random() * 512;
      ctx.strokeStyle = bump ? 'rgba(106,106,106,.30)' : 'rgba(70,51,33,.22)'; ctx.lineWidth = 0.4 + random() * 0.6;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 5, y + 16, x - 5, y + 57, x + 2, y + 86); ctx.stroke();
    }
  } else if (kind === 'earth') {
    for (let i = 0; i < 3400; i++) {
      ctx.fillStyle = bump ? `rgba(68,68,68,${random() * 0.26})` : `rgba(64,59,39,${random() * 0.15})`;
      const size = 1 + random() * 2; ctx.fillRect(random() * 256, random() * 512, size, size);
    }
  } else if (kind === 'concrete') {
    for (let i = 0; i < 1400; i++) {
      const tone = bump ? 112 + random() * 50 : 90 + random() * 90;
      const alpha = bump ? 0.30 : 0.065;
      ctx.fillStyle = `rgba(${tone},${tone},${tone},${alpha})`;
      ctx.fillRect(random() * 256, random() * 512, 0.6 + random() * 1.2, 0.6 + random() * 1.2);
    }
  }
  const texture = new THREE.CanvasTexture(c);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 6;
  if (!bump) texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, texture);
  return texture;
}

const kinds = new Map([
  [C.ivory, 'marble'], [C.marble, 'marble'], [C.whiteShell, 'marble'],
  [C.limestone, 'stone'], [C.stone, 'stone'], [C.plaster, 'concrete'],
  [C.sandstone, 'sandstone'], [C.sandstoneDark, 'sandstone'], [C.concrete, 'concrete'],
  [C.brick, 'brick'], [C.brickDark, 'brick'], [C.terracotta, 'brick'],
  [C.slate, 'tile'], [C.tile, 'tile'], [C.gold, 'metal'], [C.goldLight, 'metal'],
  [C.metal, 'metal'], [C.silver, 'metal'], [C.steel, 'metal'], [C.iron, 'metal'],
  [C.glass, 'glass'], [C.glassLight, 'glass'], [C.darkGlass, 'glass'], [C.window, 'glass'],
  [C.earth, 'earth'], [C.rock, 'concrete'], [C.wood, 'wood'],
]);

const metalColors = new Set([C.gold, C.goldLight, C.metal, C.silver, C.steel, C.iron]);
export function createSurfaceMaterial(color, options = {}) {
  const kind = options.texture || kinds.get(color);
  if (!kind) return null;
  return {
    kind,
    map: canvasTexture(kind),
    bumpMap: canvasTexture(kind, true),
    bumpScale: options.bumpScale ?? (kind === 'glass' ? 0.006 : kind === 'metal' ? 0.002 : 0.018),
    roughness: options.roughness ?? (kind === 'glass' ? 0.18 : kind === 'metal' ? 0.36 : 0.76),
    metalness: options.metalness ?? (kind === 'glass' ? 0.38 : metalColors.has(color) ? 0.58 : 0.035),
  };
}
