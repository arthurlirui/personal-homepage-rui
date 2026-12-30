import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TILE_SIZE = 1024;

function brushedMetal() {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 256;
  const context = canvas.getContext('2d');
  context.fillStyle = '#dedede'; context.fillRect(0, 0, 128, 256);
  let seed = 7021;
  for (let y = 0; y < 256; y++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const tone = 160 + seed % 86;
    context.fillStyle = `rgb(${tone},${tone},${tone})`;
    context.fillRect(0, y, 128, 1);
  }
  for (let x = 0; x < 128; x += 16) {
    context.fillStyle = 'rgba(255,255,255,0.16)'; context.fillRect(x, 0, 1, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

function createRingInlayTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = TILE_SIZE; canvas.height = TILE_SIZE;
  const context = canvas.getContext('2d');
  let seed = 0x5f3759df;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // One tile spans one model unit (ten real metres); only vertical grain crosses its edges.
  context.fillStyle = '#a97c2c'; context.fillRect(0, 0, TILE_SIZE, TILE_SIZE);
  for (let x = 0; x < TILE_SIZE; x++) {
    const light = random() > 0.46;
    const alpha = 0.012 + random() * 0.028;
    context.fillStyle = light ? `rgba(242,227,187,${alpha})` : `rgba(93,64,24,${alpha})`;
    context.fillRect(x, 0, 1, TILE_SIZE);
  }
  for (let band = 0; band < 90; band++) {
    context.fillStyle = `rgba(195,154,72,${0.025 + random() * 0.045})`;
    context.fillRect(random() * TILE_SIZE, 0, 1 + random() * 4, TILE_SIZE);
  }

  const rings = [];
  const cellSize = 1 / 6;
  const diameterTiers = [0.07, 0.09, 0.12, 0.16, 0.20, 0.25, 0.30, 0.34];
  const addRing = (x, y, diameter) => rings.push({ x, y, diameter, alpha: 0.82 + random() * 0.18 });
  for (let row = 0; row < 6; row++) {
    for (let column = 0; column < 6; column++) {
      const densityWave = 0.5 + 0.5 * Math.sin(row * 0.83 + column * 1.31);
      if (random() < 0.08 + densityWave * 0.14) continue;
      const x = (column + 0.5) * cellSize + (random() - 0.5) * cellSize * 0.74 + (random() - 0.5) * 0.035;
      const y = (row + 0.5) * cellSize + (random() - 0.5) * cellSize * 0.74 + (random() - 0.5) * 0.035;
      const tier = diameterTiers[Math.floor(random() * diameterTiers.length)];
      const diameter = THREE.MathUtils.clamp(tier + (random() - 0.5) * 0.012, 0.07, 0.34);
      addRing(x, y, diameter);

      if (diameter >= 0.12 && random() < 0.40) {
        const innerDiameter = Math.max(0.06, diameter * (0.48 + random() * 0.24));
        addRing(x + (random() - 0.5) * 0.008, y + (random() - 0.5) * 0.008, innerDiameter);
      }
      if (random() < 0.18) {
        const angle = random() * Math.PI * 2;
        const offset = diameter * (0.28 + random() * 0.22);
        const companionDiameter = Math.max(0.06, diameter * (0.52 + random() * 0.30));
        addRing(x + Math.cos(angle) * offset, y + Math.sin(angle) * offset, companionDiameter);
      }
    }
  }

  for (const ring of rings) {
    const lineWidth = 2.8 + random() * 1.8;
    const radius = (ring.diameter * TILE_SIZE - lineWidth) / 2;
    context.strokeStyle = random() < 0.5 ? '#f4e4b2' : '#efd6a0';
    context.lineWidth = lineWidth;
    context.globalAlpha = ring.alpha;
    for (let offsetY = -TILE_SIZE; offsetY <= TILE_SIZE; offsetY += TILE_SIZE) {
      for (let offsetX = -TILE_SIZE; offsetX <= TILE_SIZE; offsetX += TILE_SIZE) {
        context.beginPath();
        context.arc(ring.x * TILE_SIZE + offsetX, ring.y * TILE_SIZE + offsetY, radius, 0, Math.PI * 2);
        context.stroke();
      }
    }
  }
  context.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

const brush = brushedMetal();
const ringPattern = createRingInlayTexture();
const physical = (color, options) => new THREE.MeshPhysicalMaterial({ color, ...options });
const ringGoldOptions = texture => ({
  map: texture,
  bumpMap: texture,
  bumpScale: 0.0065,
  metalness: 0.90,
  roughness: 0.30,
  clearcoat: 0.25,
  clearcoatRoughness: 0.18,
  envMapIntensity: 0.85,
});

export function ringMaterialFor(width, height) {
  const texture = ringPattern.clone();
  texture.repeat.set(width, height);
  texture.needsUpdate = true;
  return physical(0xffffff, ringGoldOptions(texture));
}

export const materials = {
  gold: physical(0xd2a845, { metalness: 0.93, roughness: 0.32, map: brush, bumpMap: brush, bumpScale: 0.006, clearcoat: 0.35, clearcoatRoughness: 0.20 }),
  goldLight: physical(0xe8c680, { metalness: 0.91, roughness: 0.28, clearcoat: 0.48, clearcoatRoughness: 0.14 }),
  goldShadow: physical(0xa8853f, { metalness: 0.90, roughness: 0.38, map: brush, bumpMap: brush, bumpScale: 0.004 }),
  goldPanel: physical(0xc9a13b, { metalness: 0.92, roughness: 0.35, clearcoat: 0.32, clearcoatRoughness: 0.22 }),
  goldEdge: physical(0xdcbc72, { metalness: 0.92, roughness: 0.30, clearcoat: 0.44, clearcoatRoughness: 0.16 }),
  ringGold: physical(0xffffff, ringGoldOptions(ringPattern)),
  gasket: new THREE.MeshStandardMaterial({ color: 0x64513b, metalness: 0.66, roughness: 0.40 }),
  glass: physical(0x3a5266, { metalness: 0.24, roughness: 0.13, clearcoat: 0.88, clearcoatRoughness: 0.075, transparent: true, opacity: 0.78 }),
  glassDark: physical(0x203749, { metalness: 0.32, roughness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.075 }),
  walkGlass: physical(0xcfe2ee, { metalness: 0.0, roughness: 0.08, transmission: 0.98, thickness: 0.025, ior: 1.45, clearcoat: 0.65, clearcoatRoughness: 0.06, transparent: true, opacity: 0.38, side: THREE.DoubleSide }),
  steel: new THREE.MeshStandardMaterial({ color: 0x59686b, metalness: 0.84, roughness: 0.29 }),
  darkSteel: new THREE.MeshStandardMaterial({ color: 0x263a3c, metalness: 0.70, roughness: 0.34 }),
  stone: new THREE.MeshStandardMaterial({ color: 0xe6dfce, roughness: 0.81 }),
  stoneEdge: new THREE.MeshStandardMaterial({ color: 0xb8b5a5, roughness: 0.75 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x426a42, roughness: 0.95 }),
  leaves: new THREE.MeshStandardMaterial({ color: 0x386f4a, roughness: 0.82, side: THREE.DoubleSide }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x806642, roughness: 0.87 }),
  water: physical(0x276f78, { metalness: 0.67, roughness: 0.085, clearcoat: 1.0, clearcoatRoughness: 0.055 }),
  light: new THREE.MeshStandardMaterial({ color: 0xffdf9b, emissive: 0xffb84a, emissiveIntensity: 0.14, roughness: 0.30 }),
  people: new THREE.MeshStandardMaterial({ color: 0xede3d3, roughness: 0.90 }),
};

const unitBox = new THREE.BoxGeometry(1, 1, 1);
const UP = new THREE.Vector3(0, 1, 0);
function computeMatrix(position, scale, rotation = 0) {
  const transform = new THREE.Object3D();
  if (position.isVector3) transform.position.copy(position);
  else transform.position.set(...position);
  if (Array.isArray(scale)) transform.scale.set(...scale);
  else transform.scale.copy(scale);
  if (Array.isArray(rotation)) transform.rotation.set(...rotation);
  else transform.rotation.y = rotation;
  transform.updateMatrix();
  return transform.matrix.clone();
}

export class GeometryBatches {
  constructor() {
    this.batches = new Map();
    this.rodGeometry = new THREE.CylinderGeometry(1, 1, 1, 7);
    this.planeGeometry = new THREE.PlaneGeometry(1, 1);
  }
  add(geometry, material, matrix) {
    const key = `${geometry.uuid}:${material.uuid}`;
    if (!this.batches.has(key)) this.batches.set(key, { geometry, material, matrices: [] });
    this.batches.get(key).matrices.push(matrix);
  }
  box(material, position, scale, rotation = 0) {
    this.add(unitBox, material, computeMatrix(position, scale, rotation));
  }
  plane(material, position, scale, rotation = 0) {
    this.add(this.planeGeometry, material, computeMatrix(position, scale, rotation));
  }
  rod(material, start, end, radius) {
    const a = start.isVector3 ? start : new THREE.Vector3(...start);
    const b = end.isVector3 ? end : new THREE.Vector3(...end);
    const delta = b.clone().sub(a);
    const transform = new THREE.Object3D();
    transform.position.copy(a).add(b).multiplyScalar(0.5);
    transform.quaternion.setFromUnitVectors(UP, delta.clone().normalize());
    transform.scale.set(radius, delta.length(), radius);
    transform.updateMatrix();
    this.add(this.rodGeometry, material, transform.matrix.clone());
  }
  flush(parent) {
    for (const { geometry, material, matrices } of this.batches.values()) {
      const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
      matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
      mesh.instanceMatrix.needsUpdate = true;
      mesh.castShadow = !material.transparent;
      mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      parent.add(mesh);
    }
  }
}

export function box(parent, material, width, height, depth, x, y, z, rotation = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z); mesh.rotation.y = rotation;
  mesh.castShadow = !material.transparent; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
export function roundedBox(parent, material, width, height, depth, x, y, z, radius = 0.06) {
  const r = Math.min(radius, width * 0.3, height * 0.3, depth * 0.3);
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(width, height, depth, 4, r), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = !material.transparent; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
export function rod(parent, material, start, end, radius, sides = 9) {
  const a = start.isVector3 ? start : new THREE.Vector3(...start);
  const b = end.isVector3 ? end : new THREE.Vector3(...end);
  const delta = b.clone().sub(a);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, delta.length(), sides), material);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, delta.normalize());
  mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
  return mesh;
}
export function cylinder(parent, material, top, bottom, height, x, y, z, segments = 24) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, height, segments), material);
  mesh.position.set(x, y, z); mesh.castShadow = !material.transparent; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
