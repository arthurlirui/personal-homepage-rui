import * as THREE from 'three';
import { C, box, cylinder, rod, tube, torus, sphere, part, material, windowGrid, finishModel } from './model-utils.js';

const BASE = 0.125;
const FLOOR_HEIGHT = 0.068;
const FLOORS_PER_TIER = 8;
const WING_FLOORS = [72, 64, 56];
const CORE_FLOORS = 104;
const DISPLAY_BASIS = 'image/burj-khalifa-details/05.avif';
const OBSERVATION_FLOORS = new Set([66, 67, 82, 83]);
const UP = new THREE.Vector3(0, 1, 0);

function batch(parent, geometry, mat) {
  return { parent, geometry, material: mat, matrices: [] };
}
function put(b, matrix) {
  b.matrices.push(matrix.clone());
}
function flush(batches) {
  for (const b of batches) {
    if (!b.matrices.length) continue;
    const mesh = new THREE.InstancedMesh(b.geometry, b.material, b.matrices.length);
    b.matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    b.parent.add(mesh);
  }
}
function boxMatrix(b, position, scale, rotation = 0) {
  const o = new THREE.Object3D();
  o.position.copy(position);
  o.scale.set(...scale);
  o.rotation.y = rotation;
  o.updateMatrix();
  put(b, o.matrix);
}
function wallMatrix(b, a, c, y, height, depth = 1) {
  const dx = c.x - a.x, dz = c.z - a.z;
  const angle = Math.atan2(-dz, dx);
  const half = Math.hypot(dx, dz) / 2;
  boxMatrix(b, new THREE.Vector3((a.x + c.x) / 2, y, (a.z + c.z) / 2), [half * 2.01, height, depth], angle);
}
function rodMatrix(b, a, c, radius) {
  const o = new THREE.Object3D();
  const delta = c.clone().sub(a);
  o.position.copy(a).add(c).multiplyScalar(0.5);
  o.quaternion.setFromUnitVectors(UP, delta.clone().normalize());
  o.scale.set(radius, delta.length(), radius);
  o.updateMatrix();
  put(b, o.matrix);
}
function wingOutline(length, width, angle) {
  const bevel = width * 0.24;
  const points = [
    [-width / 2, 0], [width / 2, 0],
    [width / 2, length - bevel], [width / 2 - bevel, length],
    [-width / 2 + bevel, length], [-width / 2, length - bevel],
  ];
  return points.map(([x, z]) => new THREE.Vector3(
    Math.cos(angle) * x + Math.sin(angle) * z, 0,
    -Math.sin(angle) * x + Math.cos(angle) * z,
  ));
}
function coreOutline(radius) {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = i * Math.PI / 3;
    return new THREE.Vector3(Math.sin(angle) * radius, 0, Math.cos(angle) * radius);
  });
}
function coreRadius(globalFloor) {
  return globalFloor <= 72 ? 0.155 - globalFloor * 0.001 : 0.083 - (globalFloor - 72) / 32 * 0.050;
}
function samples(a, b) {
  const count = Math.max(1, Math.round(a.distanceTo(b) / 0.018));
  return Array.from({ length: count + 1 }, (_, i) => a.clone().lerp(b, i / count));
}
function roof(parent, contour, y, color) {
  const vertices = [];
  for (let i = 1; i < contour.length - 1; i++) {
    for (const p of [contour[0], contour[i], contour[i + 1]]) vertices.push(p.x, y, p.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return part(parent, geometry, color, 0, 0, 0, { metalness: 0.52, roughness: 0.38, side: THREE.DoubleSide });
}
function gridEdges(points) {
  return points.map((start, i) => [start, points[(i + 1) % points.length]]);
}

function addTower(g, engineering) {
  const glassColors = [0x6e9ca7, 0x5a8595, 0x789ba3, 0x477789, 0x89aeb2];
  const glassBatches = glassColors.map((color) => batch(g, new THREE.PlaneGeometry(1, 1), material(color, { texture: 'glass', metalness: 0.48, roughness: 0.20, side: THREE.DoubleSide })));
  const observationGlass = batch(g, new THREE.PlaneGeometry(1, 1), material(C.darkGlass, { texture: 'glass', metalness: 0.48, roughness: 0.16, side: THREE.DoubleSide }));
  const coreB = batch(g, new THREE.CylinderGeometry(1, 1, 1, 6), material(C.glassLight, { metalness: 0.45, roughness: 0.20 }));
  const frameB = batch(g, new THREE.BoxGeometry(1, 1, 1), material(C.silver, { metalness: 0.74, roughness: 0.31 }));
  const darkB = batch(g, new THREE.BoxGeometry(1, 1, 1), material(0x345562, { texture: 'metal', metalness: 0.58, roughness: 0.34 }));
  const steelB = batch(g, new THREE.BoxGeometry(1, 1, 1), material(C.metal, { metalness: 0.66, roughness: 0.28 }));
  const finB = batch(g, new THREE.CylinderGeometry(1, 1, 1, 5), material(C.silver, { metalness: 0.76, roughness: 0.26 }));
  const tierEnds = [];
  let facadePanels = 0, cleaningUnits = 0;

  function curtainBand(contour, floorY, globalFloor, wing, includeRear = true) {
    const edges = gridEdges(contour);
    if (!includeRear) edges.shift();
    for (const [a, b] of edges) {
      const line = samples(a, b);
      for (let section = 0; section < line.length - 1; section++) {
        const p = line[section], q = line[section + 1];
        const target = OBSERVATION_FLOORS.has(globalFloor) ? observationGlass : glassBatches[(globalFloor + wing + section) % glassBatches.length];
        wallMatrix(target, p, q, floorY + FLOOR_HEIGHT * 0.53, FLOOR_HEIGHT * 0.70);
        wallMatrix(frameB, p, q, floorY + FLOOR_HEIGHT * 0.92, 0.006, 0.006);
        wallMatrix(darkB, p, q, floorY + FLOOR_HEIGHT * 0.13, 0.008, 0.006);
        facadePanels++;
      }
      for (const point of line) {
        rodMatrix(finB, point.clone().setY(floorY), point.clone().setY(floorY + FLOOR_HEIGHT), 0.0022);
      }
    }
  }

  for (let globalFloor = 0; globalFloor < CORE_FLOORS; globalFloor++) {
    const bottom = BASE + globalFloor * FLOOR_HEIGHT;
    const radius = coreRadius(globalFloor), nextRadius = coreRadius(globalFloor + 1);
    rodMatrix(coreB, new THREE.Vector3(0, bottom, 0), new THREE.Vector3(0, bottom + FLOOR_HEIGHT, 0), (radius + nextRadius) / 2);
    curtainBand(coreOutline(radius), bottom, globalFloor, 0);
  }

  for (let globalFloor = 0; globalFloor < CORE_FLOORS; globalFloor += FLOORS_PER_TIER) {
    const bottom = BASE + globalFloor * FLOOR_HEIGHT;
    const top = BASE + (globalFloor + FLOORS_PER_TIER) * FLOOR_HEIGHT;
    const contour = coreOutline(coreRadius(globalFloor));
    roof(g, contour, top, C.metal);
    for (const [a, b] of gridEdges(contour)) wallMatrix(frameB, a, b, top + 0.012, 0.014, 0.008);
    tierEnds.push({ kind: 'core', bottomFloor: globalFloor, topFloor: globalFloor + FLOORS_PER_TIER, bottom, top, radius: coreRadius(globalFloor) });
  }

  for (let wing = 0; wing < 3; wing++) {
    const angle = wing * Math.PI * 2 / 3;
    for (let firstFloor = 0; firstFloor < WING_FLOORS[wing]; firstFloor += FLOORS_PER_TIER) {
      const floorCount = Math.min(FLOORS_PER_TIER, WING_FLOORS[wing] - firstFloor);
      const step = Math.floor(firstFloor / FLOORS_PER_TIER);
      const length = 0.66 - step * 0.057 - wing * 0.012;
      const width = 0.31 - step * 0.019;
      const bottom = BASE + firstFloor * FLOOR_HEIGHT;
      const top = bottom + floorCount * FLOOR_HEIGHT;
      const contour = wingOutline(length, width, angle);
      for (let floor = 0; floor < floorCount; floor++) {
        curtainBand(contour, bottom + floor * FLOOR_HEIGHT, firstFloor + floor, wing, false);
      }
      roof(g, contour, top, C.metal);
      const exposedEdges = gridEdges(contour).slice(1);
      for (const [a, b] of exposedEdges) wallMatrix(frameB, a, b, top + 0.018, 0.025, 0.009);
      if ([1, 3, 5, 7].includes(step)) {
        const [a, b] = exposedEdges[1];
        wallMatrix(steelB, a, b, top + 0.009, 0.013, 0.012);
        const service = a.clone().lerp(b, 0.50).multiplyScalar(0.98);
        boxMatrix(steelB, new THREE.Vector3(service.x, top + 0.036, service.z), [0.043, 0.031, 0.028], angle);
        cleaningUnits++;
      }
      tierEnds.push({ kind: 'wing', wing, bottomFloor: firstFloor, topFloor: firstFloor + floorCount, bottom, top, length, width, roof: true });
    }
  }
  flush([...glassBatches, observationGlass, coreB, frameB, darkB, steelB, finB]);
  let y = BASE + CORE_FLOORS * FLOOR_HEIGHT;
  const spireBase = y;
  const radiusSequence = [0.047, 0.033, 0.023, 0.013, 0.006];
  const spireSections = [];
  for (let i = 0; i < radiusSequence.length; i++) {
    const height = [0.16, 0.19, 0.20, 0.30, 0.23][i];
    cylinder(g, radiusSequence[i] * 0.62, radiusSequence[i], height, C.silver, 0, y + height / 2, 0, 16, { metalness: 0.74, roughness: 0.22 });
    torus(g, radiusSequence[i] * 1.03, 0.0035, C.metal, 0, y + 0.012, 0, true, { metalness: 0.76 });
    spireSections.push({ bottom: y, top: y + height, radius: radiusSequence[i] });
    y += height;
  }
  rod(g, new THREE.Vector3(0, y, 0), new THREE.Vector3(0, y + 0.12, 0), 0.004, C.silver, 10);
  engineering.tower = {
    tiers: tierEnds.length,
    floors: CORE_FLOORS,
    facadePanels,
    tierEnds,
    wingEnds: [...WING_FLOORS],
    wingTerraces: tierEnds.filter((tier) => tier.kind === 'wing').length,
    coreTaper: [coreRadius(0), coreRadius(CORE_FLOORS)],
    independentWingSetbacks: true,
    spireSections,
    cleaningUnits,
    curtainWallFlatPanels: true,
    displayProportions: 'simplified',
    designReference: DISPLAY_BASIS,
    top: y + 0.12,
  };
  engineering.observationBand = {
    below: BASE + 66 * FLOOR_HEIGHT,
    above: BASE + 68 * FLOOR_HEIGHT,
    continuousCurtainBand: true,
  };
}

function cube(g, w, h, d, color, x, y, z, metalness) {
  return box(g, w, h, d, color, x, y, z, metalness === undefined ? {} : { metalness, roughness: 0.28 });
}
function addEntryPavilion(g, angle, engineering) {
  const pavilion = new THREE.Group();
  pavilion.rotation.y = angle;
  g.add(pavilion);
  cube(pavilion, 0.73, 0.040, 0.61, C.marble, 0, 0.104, 0.92);
  cube(pavilion, 0.46, 0.032, 0.30, C.steel, 0, 0.232, 0.51, 0.50);
  box(pavilion, 0.51, 0.20, 0.24, C.darkGlass, 0, BASE + 0.10, 0.99, { transparent: true, opacity: 0.66, metalness: 0.24, roughness: 0.12 });
  cube(pavilion, 0.68, 0.027, 0.45, C.silver, 0, 0.343, 1.00, 0.73);
  cube(pavilion, 0.65, 0.011, 0.27, C.glassLight, 0, 0.37, 1.17, 0.48);
  for (let i = 0; i < 9; i++) {
    const x = -0.255 + i * 0.51 / 8;
    rod(pavilion, new THREE.Vector3(x, BASE, 1.113), new THREE.Vector3(x, 0.327, 1.113), 0.0025, C.silver, 6);
    if (i % 2 === 0) rod(pavilion, new THREE.Vector3(x, 0.368, 1.04), new THREE.Vector3(x, 0.368, 1.305), 0.002, C.silver, 5);
  }
  for (const x of [-0.095, 0.095]) {
    cube(pavilion, 0.083, 0.162, 0.006, C.glassLight, x, BASE + 0.086, 1.115, 0.25);
    rod(pavilion, new THREE.Vector3(x - 0.024, BASE + 0.086, 1.122), new THREE.Vector3(x + 0.024, BASE + 0.086, 1.122), 0.0026, C.silver, 6);
  }
  for (let i = 0; i < 4; i++) {
    const y = 0.145 + i * 0.045;
    rod(pavilion, new THREE.Vector3(-0.258, y, 1.114), new THREE.Vector3(0.258, y, 1.114), 0.0017, C.metal, 5);
  }
  for (const x of [-0.31, 0.31]) {
    rod(pavilion, new THREE.Vector3(x, 0.123, 1.30), new THREE.Vector3(x, 0.366, 1.30), 0.0065, C.silver, 8);
    rod(pavilion, new THREE.Vector3(x, 0.365, 1.045), new THREE.Vector3(x, 0.365, 1.30), 0.004, C.silver, 8);
  }
  for (let i = 0; i < 5; i++) cube(pavilion, 0.69, 0.014, 0.079, C.limestone, 0, 0.106 - i * 0.008, 1.235 + i * 0.070);
  engineering.entryPavilions++;
  engineering.entryConnections.push({ angle, platformY: 0.124, entryCenterZ: 0.99, towerBase: BASE });
}
function roofEquipment(g, w, d, y) {
  const count = Math.max(2, Math.floor(w / 0.35));
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 0.24;
    cube(g, 0.18, 0.072, 0.14, C.steel, x, y + 0.045, 0, 0.35);
    cylinder(g, 0.047, 0.047, 0.008, C.darkGlass, x, y + 0.085, 0, 12);
    for (let blade = 0; blade < 4; blade++) {
      const a = blade * Math.PI / 2;
      rod(g, new THREE.Vector3(x - 0.035 * Math.cos(a), y + 0.090, -0.035 * Math.sin(a)), new THREE.Vector3(x + 0.035 * Math.cos(a), y + 0.090, 0.035 * Math.sin(a)), 0.0028, C.silver, 5);
    }
  }
  for (const z of [-d / 2, d / 2]) cube(g, w + 0.035, 0.04, 0.032, C.limestone, 0, y + 0.025, z);
  for (const x of [-w / 2, w / 2]) cube(g, 0.032, 0.04, d, C.limestone, x, y + 0.025, 0);
}
function addLowRise(g, x, z, w, d, h, angle, name) {
  const building = new THREE.Group();
  building.position.set(x, 0, z); building.rotation.y = angle; g.add(building);
  cube(building, w + 0.10, 0.052, d + 0.10, C.limestone, 0, 0.076, 0);
  cube(building, w, h, d, C.stone, 0, 0.086 + h / 2, 0);
  cube(building, w + 0.07, 0.041, d + 0.07, C.limestone, 0, 0.086 + h, 0);
  for (let row = 0; row < 3; row++) windowGrid(building, w, h * 0.37, d, 1, Math.max(4, Math.round(w / 0.17)), 0, 0.15 + row * h * 0.26, 0);
  for (let i = 0; i <= 8; i++) {
    const p = -w / 2 + i * w / 8;
    cube(building, 0.033, h * 0.90, 0.055, C.limestone, p, 0.10 + h * 0.45, d / 2 + 0.013);
    cube(building, 0.033, h * 0.90, 0.055, C.limestone, p, 0.10 + h * 0.45, -d / 2 - 0.013);
  }
  cube(building, w + 0.08, 0.026, 0.26, C.silver, 0, 0.235, d / 2 + 0.13, 0.66);
  windowGrid(building, w * 0.93, 0.09, 0.024, 1, Math.max(4, Math.round(w / 0.12)), 0, 0.11, d / 2 + 0.015);
  for (let i = 0; i < 7; i++) {
    const p = -w * 0.44 + i * w * 0.88 / 6;
    cube(building, 0.026, 0.15, 0.029, C.limestone, p, 0.162, d / 2 + 0.23);
  }
  roofEquipment(building, w * 0.82, d * 0.90, 0.105 + h);
  return name;
}
function addBench(g, x, z, angle) {
  const bench = new THREE.Group(); bench.position.set(x, 0.10, z); bench.rotation.y = angle; g.add(bench);
  for (let i = 0; i < 4; i++) cube(bench, 0.19, 0.013, 0.014, C.wood, 0, 0.033, -0.023 + i * 0.016);
  for (const side of [-1, 1]) cube(bench, 0.016, 0.042, 0.07, C.metal, side * 0.072, 0.017, 0);
  cube(bench, 0.19, 0.032, 0.012, C.wood, 0, 0.072, -0.045);
}
function addPedestrian(g, x, z, angle, color) {
  const person = new THREE.Group(); person.position.set(x, 0.09, z); person.rotation.y = angle; g.add(person);
  cylinder(person, 0.009, 0.007, 0.023, color, 0, 0.041, 0, 8);
  sphere(person, 0.007, 0xc29a76, 0, 0.061, 0, [0.88, 1.12, 0.86]);
  for (const side of [-1, 1]) {
    rod(person, new THREE.Vector3(side * 0.004, 0.030, 0), new THREE.Vector3(side * 0.007, 0.004, side * 0.004), 0.0032, C.darkGlass, 5);
    rod(person, new THREE.Vector3(side * 0.009, 0.048, 0), new THREE.Vector3(side * 0.014, 0.027, 0.003), 0.0028, color, 5);
  }
}
function addPalm(g, x, z, height, orientation) {
  const foot = new THREE.Vector3(x, 0.09, z);
  const top = new THREE.Vector3(x + Math.sin(orientation) * 0.026, 0.09 + height, z + Math.cos(orientation) * 0.026);
  rod(g, foot, top, 0.008, C.wood, 8);
  for (let ring = 0; ring < 6; ring++) {
    torus(g, 0.009, 0.002, C.stone, x, 0.10 + ring * height / 7, z, true, { roughness: 0.8 });
  }
  for (let branch = 0; branch < 9; branch++) {
    const a = orientation + branch * Math.PI * 2 / 9;
    const tip = top.clone().add(new THREE.Vector3(Math.cos(a) * 0.155, -0.055, Math.sin(a) * 0.155));
    const middle = top.clone().add(new THREE.Vector3(Math.cos(a) * 0.096, 0.030, Math.sin(a) * 0.096));
    tube(g, [top, middle, tip], 0.004, C.green, 10);
    const lateral = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    const vertices = [];
    for (let leaf = 1; leaf < 6; leaf++) {
      const p = top.clone().lerp(tip, leaf / 6);
      p.y += Math.sin(leaf / 6 * Math.PI) * 0.032;
      const width = 0.026 * (1 - leaf / 7);
      for (const s of [-1, 1]) {
        const outer = p.clone().addScaledVector(lateral, s * width);
        outer.y -= 0.014;
        vertices.push(p.x, p.y, p.z, outer.x, outer.y, outer.z, tip.x, tip.y, tip.z);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3)); geometry.computeVertexNormals();
    part(g, geometry, C.green, 0, 0, 0, { side: THREE.DoubleSide, roughness: 0.85 });
  }
}
function addSite(g, engineering) {
  cube(g, 4.65, 0.06, 4.15, C.limestone, 0, 0.025, 0);
  for (let i = -4; i <= 4; i++) cube(g, 4.40, 0.005, 0.008, C.stone, 0, 0.058, i * 0.44);
  cube(g, 3.85, 0.012, 0.20, C.marble, -0.05, 0.064, -1.72);
  cylinder(g, 1.27, 1.30, 0.07, C.marble, 0, 0.075, 0, 64);
  for (let wing = 0; wing < 3; wing++) addEntryPavilion(g, wing * Math.PI * 2 / 3, engineering);
  const mall = addLowRise(g, 1.76, -0.34, 0.92, 1.96, 0.39, 0.0, 'retail-podium');
  cube(g, 0.48, 0.185, 0.52, C.stone, 2.07, 0.16, 0.95);
  cube(g, 0.51, 0.025, 0.58, C.limestone, 2.07, 0.265, 0.95);
  windowGrid(g, 0.48, 0.14, 0.52, 2, 3, 2.07, 0.08, 0.95);
  const office = addLowRise(g, -1.58, -0.77, 0.83, 1.14, 0.32, -0.10, 'office-annex');
  engineering.annexBuildings.push({ name: mall }, { name: office });
  const waterY = 0.073;
  const border = cylinder(g, 1, 1, 0.040, C.marble, 0, waterY, 1.58, 80);
  border.scale.set(2.18, 1, 0.65);
  const lake = cylinder(g, 1, 1, 0.010, C.pool, 0, waterY + 0.021, 1.58, 80, { roughness: 0.13, metalness: 0.52 });
  lake.scale.set(2.135, 1, 0.609);
  cube(g, 0.34, 0.022, 0.65, C.marble, 0, 0.106, 0.86);
  for (const sign of [-1, 1]) {
    rod(g, new THREE.Vector3(sign * 0.17, 0.15, 0.61), new THREE.Vector3(sign * 0.17, 0.15, 1.12), 0.004, C.silver, 6);
    for (let i = 0; i < 5; i++) rod(g, new THREE.Vector3(sign * 0.17, 0.11, 0.62 + i * 0.12), new THREE.Vector3(sign * 0.17, 0.15, 0.62 + i * 0.12), 0.0034, C.silver, 5);
  }
  const jets = [];
  for (let row = 0; row < 2; row++) for (let i = 0; i < 31; i++) {
    const x = -1.91 + i * 3.82 / 30;
    const z = 1.59 + (row ? 0.15 : -0.12) + Math.cos(x * 1.18) * 0.12;
    const jet = new THREE.Group(); jet.position.set(x, waterY + 0.027, z); g.add(jet);
    tube(jet, [[0, 0, 0], [0.036, 0.075, -0.09], [0.055, 0.11, -0.16], [0.075, 0.026, -0.23]], 0.0032, 0xc3e8ed, 16);
    jets.push({ group: jet, phase: i * 0.28 + row * 1.1 });
  }
  for (let i = 0; i < 15; i++) {
    const a = i * Math.PI * 2 / 15;
    const x = Math.cos(a) * 2.23, z = 1.58 + Math.sin(a) * 0.69;
    addPalm(g, x, z, 0.20 + (i % 3) * 0.023, a);
    if (i % 2 === 0) addBench(g, x * 0.91, 1.58 + (z - 1.58) * 0.88, -a + Math.PI / 2);
  }
  const coats = [0x254959, 0xf0e9d9, 0x604e42, 0x252525, 0x8c7454];
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI * 2 / 18;
    addPedestrian(g, Math.cos(a) * 1.95, 1.58 + Math.sin(a) * 0.55, -a, coats[i % coats.length]);
  }
  engineering.site = { footprint: [4.65, 4.15], promenadeAndFountain: true, fountainJets: jets.length, pedestrians: 18, palms: 15, contextSchematic: true };
  g.userData.fountainJets = jets;
}

export function createBurjKhalifaComplex() {
  const g = new THREE.Group();
  const engineering = {
    basis: 'https://www.architectmagazine.com/technology/architectural-detail/detail-burj-khalifa-curtain-wall_o/',
    entryPavilions: 0,
    entryConnections: [],
    designReference: DISPLAY_BASIS,
    contextReferences: ['01.jpg', '02.jpg', '03.jpg', '04.jpg'].map((file) => `image/burj-khalifa-details/${file}`),
    measuredDrawingDimensions: false,
    annexBuildings: [],
  };
  addSite(g, engineering);
  addTower(g, engineering);
  g.userData.engineering = engineering;
  return finishModel(g);
}
