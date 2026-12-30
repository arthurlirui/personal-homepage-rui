import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { C } from './palette.js';
import { createSurfaceMaterial } from './material-library.js';

export { C };

const materials = new Map();
const UP = new THREE.Vector3(0, 1, 0);
const v = (x, y, z) => new THREE.Vector3(x, y, z);

export function material(color, options = {}) {
  const key = JSON.stringify([color, options.texture ?? null, options.roughness, options.metalness, options.emissive, options.side, options.transparent, options.opacity]);
  if (!materials.has(key)) {
    const surface = createSurfaceMaterial(color, options);
    const Surface = surface?.kind === 'glass' ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    materials.set(key, new Surface({
      color,
      ...(surface?.kind === 'glass' ? { clearcoat: 0.64, clearcoatRoughness: 0.14, reflectivity: 0.62 } : {}),
      roughness: options.roughness ?? surface?.roughness ?? 0.72,
      metalness: options.metalness ?? surface?.metalness ?? 0.05,
      map: surface?.map ?? null,
      bumpMap: surface?.bumpMap ?? null,
      bumpScale: surface?.bumpScale ?? 0,
      emissive: options.emissive ?? 0x000000,
      emissiveIntensity: options.emissiveIntensity ?? 0.8,
      side: options.side ?? THREE.FrontSide,
      transparent: options.transparent ?? false,
      opacity: options.opacity ?? 1,
    }));
  }
  return materials.get(key);
}

export function part(parent, geometry, color, x = 0, y = 0, z = 0, options = {}) {
  const mesh = new THREE.Mesh(geometry, color?.isMaterial ? color : material(color, options));
  mesh.position.set(x, y, z);
  mesh.castShadow = options.shadow !== false;
  mesh.receiveShadow = options.receive !== false;
  parent.add(mesh);
  return mesh;
}

export function box(parent, w, h, d, color, x = 0, y = 0, z = 0, options = {}) {
  const radius = Math.min(options.radius ?? 0.025, w * 0.15, h * 0.15, d * 0.15);
  const geometry = radius > 0.002 ? new RoundedBoxGeometry(w, h, d, 1, radius) : new THREE.BoxGeometry(w, h, d);
  return part(parent, geometry, color, x, y, z, options);
}

export function cylinder(parent, rt, rb, h, color, x = 0, y = 0, z = 0, segments = 24, options = {}) {
  return part(parent, new THREE.CylinderGeometry(rt, rb, h, segments), color, x, y, z, options);
}

export function sphere(parent, r, color, x = 0, y = 0, z = 0, scale = [1, 1, 1], options = {}) {
  const mesh = part(parent, new THREE.SphereGeometry(r, 20, 14), color, x, y, z, options);
  mesh.scale.set(...scale);
  return mesh;
}

export function cone(parent, radius, h, color, x = 0, y = 0, z = 0, segments = 24, options = {}) {
  return part(parent, new THREE.ConeGeometry(radius, h, segments), color, x, y, z, options);
}

export function torus(parent, radius, tube, color, x = 0, y = 0, z = 0, horizontal = true, options = {}) {
  const mesh = part(parent, new THREE.TorusGeometry(radius, tube, 7, 36), color, x, y, z, options);
  if (horizontal) mesh.rotation.x = Math.PI / 2;
  return mesh;
}

export function rod(parent, a, b, radius, color, sides = 7) {
  const delta = b.clone().sub(a);
  const mesh = part(parent, new THREE.CylinderGeometry(radius, radius, delta.length(), sides), color);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(UP, delta.normalize());
  return mesh;
}

export function tube(parent, points, radius, color, segments = 20) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => Array.isArray(p) ? v(...p) : p));
  return part(parent, new THREE.TubeGeometry(curve, segments, radius, 7, false), color);
}

export function lathe(parent, profile, color, x = 0, y = 0, z = 0, segments = 40, options = {}) {
  return part(parent, new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), segments), color, x, y, z, options);
}

export function dome(parent, radius, height, x, y, z, color, onion = false) {
  const profile = onion ? [
    [radius * 0.72, 0], [radius * 0.93, height * 0.12], [radius, height * 0.34],
    [radius * 0.91, height * 0.55], [radius * 0.62, height * 0.78],
    [radius * 0.25, height * 0.94], [radius * 0.045, height], [0, height * 1.03],
  ] : Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI / 2;
    return [Math.cos(a) * radius, Math.sin(a) * height];
  });
  return lathe(parent, profile, color, x, y, z);
}

export function finial(parent, x, y, z, height = 0.7, color = C.gold, crescent = false) {
  rod(parent, v(x, y, z), v(x, y + height, z), 0.018, color);
  sphere(parent, 0.06, color, x, y + height * 0.38, z);
  cone(parent, 0.058, 0.15, color, x, y + height, z, 8);
  if (crescent) {
    const ring = torus(parent, 0.10, 0.015, color, x, y + height * 0.73, z + 0.05, false);
    ring.scale.set(0.75, 1.15, 1);
  }
}

export function minaret(parent, x, z, height, color = C.ivory, radius = 0.15) {
  cylinder(parent, radius * 1.18, radius * 1.22, height * 0.82, color, x, height * 0.41, z, 16);
  for (const u of [0.18, 0.57, 0.82]) {
    cylinder(parent, radius * 1.58, radius * 1.48, 0.065, color, x, height * u, z, 16);
    torus(parent, radius * 1.44, 0.012, color, x, height * u + 0.035, z);
  }
  cylinder(parent, radius * 1.30, radius * 1.12, height * 0.08, color, x, height * 0.87, z, 16);
  cone(parent, radius * 1.50, height * 0.17, color, x, height * 0.96, z, 16);
  finial(parent, x, height * 1.045, z, height * 0.08, C.gold, true);
}

export function column(parent, x, y, z, height, radius = 0.085, color = C.ivory) {
  cylinder(parent, radius * 0.78, radius, height * 0.86, color, x, y + height * 0.46, z, 14);
  cylinder(parent, radius * 1.30, radius * 1.35, height * 0.045, color, x, y + height * 0.035, z, 16);
  cylinder(parent, radius * 1.40, radius * 0.98, height * 0.07, color, x, y + height * 0.93, z, 16);
  box(parent, radius * 3, height * 0.045, radius * 3, color, x, y + height * 0.975, z);
}

export function arch(parent, width, height, thickness, depth, color, x = 0, y = 0, z = 0, rotation = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0); shape.lineTo(width / 2, 0); shape.lineTo(width / 2, height - width / 2);
  shape.absarc(0, height - width / 2, width / 2, 0, Math.PI, false); shape.closePath();
  const inner = width - thickness * 2;
  const hole = new THREE.Path();
  hole.moveTo(-inner / 2, 0.01); hole.lineTo(-inner / 2, height - thickness - inner / 2);
  hole.absarc(0, height - thickness - inner / 2, inner / 2, Math.PI, 0, true);
  hole.lineTo(inner / 2, 0.01); hole.closePath();
  shape.holes.push(hole);
  const mesh = part(parent, new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 12 }), color, x, y, z - depth / 2);
  mesh.rotation.y = rotation;
  return mesh;
}

export function portico(parent, count, width, height, x, y, z, color = C.ivory) {
  for (let i = 0; i < count; i++) column(parent, (i - (count - 1) / 2) * width / (count - 1), y, z, height, height * 0.035, color);
  box(parent, width + 0.4, 0.13, 0.55, color, x, y + height + 0.05, z);
}

export function gableRoof(parent, width, depth, height, color, x = 0, y = 0, z = 0) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0); shape.lineTo(width / 2, 0); shape.lineTo(0, height); shape.closePath();
  const mesh = part(parent, new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }), color, x, y, z - depth / 2);
  return mesh;
}

export function pediment(parent, width, height, depth, x, y, z, color = C.ivory) {
  const roof = gableRoof(parent, width, depth, height, color, x, y, z);
  const frame = tube(parent, [[x - width / 2, y + 0.03, z + depth / 2 + 0.01], [x, y + height + 0.035, z + depth / 2 + 0.01], [x + width / 2, y + 0.03, z + depth / 2 + 0.01]], 0.045, color, 2);
  return { roof, frame };
}

export function eaveRoof(parent, width, depth, height, x, y, z, color = C.tile) {
  const nx = 16, nz = 12, positions = [], indices = [], uvs = [];
  for (let iz = 0; iz <= nz; iz++) for (let ix = 0; ix <= nx; ix++) {
    const u = ix / nx, t = iz / nz, xx = (u - 0.5) * width, zz = (t - 0.5) * depth;
    const slope = Math.pow(Math.abs(zz) / (depth / 2), 0.72);
    const yy = y + height * (1 - slope) + height * 0.19 * Math.pow(Math.abs(xx) / (width / 2), 5) * slope;
    positions.push(x + xx, yy, z + zz); uvs.push(u * 8, t * 8);
    if (iz < nz && ix < nx) {
      const a = iz * (nx + 1) + ix, b = a + nx + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  part(parent, geometry, material(color, { side: THREE.DoubleSide, roughness: 0.55 }));
  rod(parent, v(x - width * 0.53, y + height + 0.02, z), v(x + width * 0.53, y + height + 0.02, z), 0.045, C.gold, 10);
  for (const side of [-1, 1]) for (const end of [-1, 1]) {
    tube(parent, [[x, y + height, z], [x + width * 0.29, y + height * 0.63, z + side * depth * 0.28], [x + end * width * 0.49, y + height * 0.27, z + side * depth * 0.48]], 0.025, color, 12);
  }
}

export function windowGrid(parent, width, height, depth, rows, cols, x, y, z, warm = false) {
  const count = rows * cols * 4;
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), material(warm ? 0xc9ad69 : C.window, { roughness: 0.26, metalness: 0.34, emissive: warm ? 0xb69b50 : 0x122427, emissiveIntensity: warm ? 0.24 : 0.12, side: THREE.DoubleSide }), count);
  const frame = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material(warm ? C.limestone : C.metal, { roughness: 0.42, metalness: 0.42 }), count * 6);
  const dummy = new THREE.Object3D(), trim = new THREE.Object3D(), matrix = new THREE.Matrix4();
  const sx = width / (cols + 1), sy = height / (rows + 1);
  const edges = [[-0.5, 0, 0.055, 1.07], [0.5, 0, 0.055, 1.07], [0, -0.5, 1.07, 0.065], [0, 0.5, 1.07, 0.065], [0, 0, 0.035, 1], [0, 0, 1, 0.035]];
  let k = 0;
  for (let face = 0; face < 4; face++) for (let row = 1; row <= rows; row++) for (let col = 1; col <= cols; col++) {
    dummy.rotation.set(0, face % 2 ? Math.PI / 2 : face === 2 ? Math.PI : 0, 0);
    if (face < 2) dummy.position.set(x + (col - (cols + 1) / 2) * sx, y + row * sy, z + (face === 0 ? depth / 2 + 0.006 : -depth / 2 - 0.006));
    else dummy.position.set(x + (face === 2 ? depth / 2 + 0.006 : -depth / 2 - 0.006), y + row * sy, z + (col - (cols + 1) / 2) * sx);
    const paneW = sx * 0.48, paneH = sy * 0.44;
    dummy.scale.set(paneW, paneH, 1); dummy.updateMatrix(); mesh.setMatrixAt(k, dummy.matrix);
    for (let edge = 0; edge < edges.length; edge++) {
      const [px, py, w, h] = edges[edge];
      trim.position.set(px * paneW, py * paneH, 0.015 * (face < 2 ? 1 : -1));
      trim.scale.set(w * paneW, h * paneH, 0.014); trim.updateMatrix();
      matrix.multiplyMatrices(dummy.matrix, trim.matrix);
      frame.setMatrixAt(k * 6 + edge, matrix);
    }
    k++;
  }
  frame.receiveShadow = true;
  parent.add(mesh, frame);
  return mesh;
}

export function floors(parent, width, depth, height, step, x, y, z, color = C.metal) {
  for (let floor = 0; floor < height; floor += step) box(parent, width + 0.03, 0.025, depth + 0.03, color, x, y + floor, z);
}

export function glassTower(parent, width, height, depth, x, z, color = C.glass, twist = 0) {
  const mesh = box(parent, width, height, depth, color, x, height / 2, z, { metalness: 0.42, roughness: 0.23 });
  if (twist) mesh.rotation.y = twist;
  windowGrid(parent, width, height * 0.95, depth, Math.floor(height / 0.22), Math.max(2, Math.floor(width / 0.14)), x, 0.08, z);
  return mesh;
}

export function stairs(parent, width, depth, steps, rise, x, y, z, color = C.ivory) {
  for (let i = 0; i < steps; i++) {
    box(parent, width - i * width * 0.025, rise, depth / steps * (steps - i), color, x, y + i * rise + rise / 2, z + i * depth / steps * 0.30);
  }
}

export function pagoda(parent, x, z, height, radius, color = C.stone) {
  cylinder(parent, radius * 0.58, radius * 0.70, height * 0.71, color, x, height * 0.355, z, 8);
  for (let tier = 0; tier < 4; tier++) {
    const r = radius * (1 - tier * 0.12), y = height * (0.13 + tier * 0.15);
    cylinder(parent, r * 1.03, r * 1.04, 0.07, color, x, y, z, 8);
    cone(parent, r * 0.83, height * 0.18, color, x, y + height * 0.18, z, 8);
  }
  cone(parent, radius * 0.36, height * 0.30, color, x, height * 0.83, z, 8);
  finial(parent, x, height * 0.98, z, height * 0.10, C.gold);
}

export function finishModel(group) {
  group.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(group);
  const size = bounds.getSize(new THREE.Vector3()), center = bounds.getCenter(new THREE.Vector3());
  const scale = 7.6 / Math.max(size.x, size.y, size.z);
  group.scale.setScalar(scale);
  group.position.set(-center.x * scale, -bounds.min.y * scale + 0.13, -center.z * scale);
  const wrapper = new THREE.Group();
  wrapper.add(group);
  wrapper.userData.height = size.y * scale;
  if (group.userData.engineering) wrapper.userData.engineering = group.userData.engineering;
  if (group.userData.fountainJets) wrapper.userData.fountainJets = group.userData.fountainJets;
  wrapper.userData.meshes = 0;
  wrapper.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
      wrapper.userData.meshes++;
    }
  });
  return wrapper;
}
