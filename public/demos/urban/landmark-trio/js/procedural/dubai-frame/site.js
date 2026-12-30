import * as THREE from 'three';
import { materials, GeometryBatches, roundedBox } from './materials.js';

const GROUND_Y = -0.08;
const PLAZA_Y = 0.045;
const LAWN_Y = 0.055;
const PATH_Y = 0.064;
const TAU = Math.PI * 2;
const PERSON_HEAD = new THREE.SphereGeometry(0.021, 9, 7);
const CLOTHING = [0xe9deca, 0x314b61, 0x5b6548, 0x806246].map(
  (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.87 }),
);

// Shape paths are described in world x/z coordinates; extrusion subsequently points up +y.
function moveTo(shape, x, z) { shape.moveTo(x, -z); }
function lineTo(shape, x, z) { shape.lineTo(x, -z); }
function quadraticTo(shape, cx, cz, x, z) { shape.quadraticCurveTo(cx, -cz, x, -z); }
function bezierTo(shape, c1x, c1z, c2x, c2z, x, z) {
  shape.bezierCurveTo(c1x, -c1z, c2x, -c2z, x, -z);
}

function shapeFromXZ(points) {
  const shape = new THREE.Shape();
  moveTo(shape, points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) lineTo(shape, points[i][0], points[i][1]);
  shape.closePath();
  return shape;
}

function prism(parent, material, shape, baseY, height, name, x = 0, z = 0) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    steps: 1,
    bevelEnabled: false,
    curveSegments: 24,
  });
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.position.set(x, baseY, z);
  mesh.castShadow = !material.transparent;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addPlaza(parent) {
  const shape = new THREE.Shape();
  moveTo(shape, -5.90, -2.725);
  lineTo(shape, 5.90, -2.725);
  quadraticTo(shape, 6.25, -2.725, 6.25, -2.375);
  lineTo(shape, 6.25, 1.62);
  bezierTo(shape, 6.25, 2.18, 5.85, 2.52, 5.28, 2.63);
  bezierTo(shape, 3.70, 2.93, 2.45, 3.20, 0, 3.20);
  bezierTo(shape, -2.45, 3.20, -3.70, 2.93, -5.28, 2.63);
  bezierTo(shape, -5.85, 2.52, -6.25, 2.18, -6.25, 1.62);
  lineTo(shape, -6.25, -2.375);
  quadraticTo(shape, -6.25, -2.725, -5.90, -2.725);
  shape.closePath();
  const slab = prism(parent, materials.stone, shape, GROUND_Y, PLAZA_Y - GROUND_Y, 'freeform-park-plaza');
  slab.userData = { topY: PLAZA_Y, frontCenterZ: 3.20, circularDisplayPlinth: false };
}

function addPavingJoints(batches) {
  for (let line = -20; line <= 20; line++) {
    batches.box(materials.stoneEdge, [line * 0.29, PLAZA_Y + 0.0015, -0.40], [0.008, 0.003, 4.25]);
  }
  for (const z of [-2.20, -1.35, -0.50, 0.35, 1.20]) {
    batches.box(materials.stoneEdge, [0, PLAZA_Y + 0.0018, z], [11.70, 0.003, 0.008]);
  }
}

function ribbonShape(points, width) {
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const before = points[Math.max(0, i - 1)];
    const after = points[Math.min(points.length - 1, i + 1)];
    const dx = after.x - before.x;
    const dz = after.z - before.z;
    const length = Math.hypot(dx, dz) || 1;
    const nx = -dz / length;
    const nz = dx / length;
    left.push([points[i].x + nx * width / 2, points[i].z + nz * width / 2]);
    right.push([points[i].x - nx * width / 2, points[i].z - nz * width / 2]);
  }
  right.reverse();
  return shapeFromXZ([...left, ...right]);
}

function curvedPoints(controlPoints, segments = 64) {
  return new THREE.CatmullRomCurve3(
    controlPoints.map(([x, z]) => new THREE.Vector3(x, 0, z)),
    false,
    'centripetal',
  ).getPoints(segments);
}

function addPath(parent, points, name) {
  prism(parent, materials.stoneEdge, ribbonShape(points, 0.22), PLAZA_Y, 0.013, `${name}-edge`);
  prism(parent, materials.stone, ribbonShape(points, 0.155), PLAZA_Y + 0.013, 0.006, name);
}

function frontWalkZ(x) {
  return 2.57 + 0.46 * (1 - (x / 4.75) ** 2);
}

function wingWalkPoints(side) {
  return curvedPoints([
    [side * 5.78, -2.20],
    [side * 5.12, -1.15],
    [side * 5.38, 0.35],
    [side * 4.82, 1.52],
    [side * 4.75, 2.57],
  ]);
}

function addParkPaths(parent) {
  const front = [];
  for (let i = 0; i <= 72; i++) {
    const x = -4.75 + i * 9.50 / 72;
    front.push(new THREE.Vector3(x, 0, frontWalkZ(x)));
  }
  addPath(parent, front, 'foreground-crescent-walk');
  for (const side of [-1, 1]) {
    addPath(parent, wingWalkPoints(side), `wing-curve-walk-${side}`);
  }
}

function palmRowControls(side) {
  return [
    [side * 4.65, -1.78],
    [side * 4.65, -0.98],
    [side * 4.65, -0.18],
    [side * 4.65, 0.62],
    [side * 4.48, 1.15],
    [side * 4.00, 1.63],
    [side * 3.53, 2.06],
  ];
}

function offsetCurvePoints(points, offset) {
  return points.map((point, index) => {
    const before = points[Math.max(0, index - 1)];
    const after = points[Math.min(points.length - 1, index + 1)];
    const dx = after.x - before.x;
    const dz = after.z - before.z;
    const length = Math.hypot(dx, dz) || 1;
    return new THREE.Vector3(point.x - dz / length * offset, 0, point.z + dx / length * offset);
  });
}

function addLawnsAndHedges(parent, batches) {
  for (const side of [-1, 1]) {
    const centerline = curvedPoints(palmRowControls(side), 72);
    prism(
      parent,
      materials.grass,
      ribbonShape(centerline, 0.72),
      PLAZA_Y,
      LAWN_Y - PLAZA_Y,
      `continuous-palm-lawn-${side}`,
    );

    // One dense outer hedge follows the entire avenue and its curved continuation.
    const hedge = offsetCurvePoints(centerline, -side * 0.35);
    hedge.forEach((point, index) => {
      const before = hedge[Math.max(0, index - 1)];
      const after = hedge[Math.min(hedge.length - 1, index + 1)];
      const angle = -Math.atan2(after.z - before.z, after.x - before.x);
      const height = 0.090 + 0.012 * Math.sin(index * 0.63);
      batches.box(
        materials.leaves,
        [point.x, LAWN_Y + height / 2, point.z],
        [0.20, height, 0.16],
        angle,
      );
    });
  }
}

const WATER_CENTER_Z = -3.50;
const WATER_HALF_ANGLE = Math.asin(2.50 / 6.40);
const WATER_TIERS = [
  { backRadius: 6.04, frontRadius: 6.16, level: 0.088 },
  { backRadius: 6.16, frontRadius: 6.28, level: 0.074 },
  { backRadius: 6.28, frontRadius: 6.40, level: 0.060 },
];

function crescentPoint(radius, angle) {
  return [radius * Math.sin(angle), WATER_CENTER_Z + radius * Math.cos(angle)];
}

function crescentBandShape(backRadius, frontRadius, halfAngle = WATER_HALF_ANGLE) {
  const shape = new THREE.Shape();
  for (let segment = 0; segment <= 64; segment++) {
    const angle = -halfAngle + segment * halfAngle * 2 / 64;
    const [x, z] = crescentPoint(backRadius, angle);
    if (segment === 0) moveTo(shape, x, z);
    else lineTo(shape, x, z);
  }
  for (let segment = 64; segment >= 0; segment--) {
    const angle = -halfAngle + segment * halfAngle * 2 / 64;
    const [x, z] = crescentPoint(frontRadius, angle);
    lineTo(shape, x, z);
  }
  shape.closePath();
  return shape;
}

function isCrescentZone(x, z, margin = 0) {
  const radius = Math.hypot(x, z - WATER_CENTER_Z);
  const angle = Math.abs(Math.atan2(x, z - WATER_CENTER_Z));
  const back = WATER_TIERS[0].backRadius - margin;
  const front = WATER_TIERS[WATER_TIERS.length - 1].frontRadius + margin;
  const angularMargin = Math.asin(Math.min(1, margin / Math.max(radius, 1)));
  return radius >= back && radius <= front && angle <= WATER_HALF_ANGLE + angularMargin;
}

function addArcBank(batches, radius, level) {
  for (let segment = 0; segment < 64; segment++) {
    const a = -WATER_HALF_ANGLE + segment * WATER_HALF_ANGLE * 2 / 64;
    const b = -WATER_HALF_ANGLE + (segment + 1) * WATER_HALF_ANGLE * 2 / 64;
    const [x1, z1] = crescentPoint(radius, a);
    const [x2, z2] = crescentPoint(radius, b);
    batches.rod(materials.stoneEdge, [x1, level, z1], [x2, level, z2], 0.008);
  }
}

function addArcCurtain(parent, radius, upperLevel, lowerLevel, name) {
  const positions = [];
  const indices = [];
  for (let segment = 0; segment <= 64; segment++) {
    const angle = -WATER_HALF_ANGLE + segment * WATER_HALF_ANGLE * 2 / 64;
    const [topX, topZ] = crescentPoint(radius, angle);
    const [bottomX, bottomZ] = crescentPoint(radius + 0.012, angle);
    positions.push(topX, upperLevel, topZ, bottomX, lowerLevel, bottomZ);
    if (segment < 64) {
      const topA = segment * 2;
      const bottomA = topA + 1;
      const topB = topA + 2;
      const bottomB = topA + 3;
      indices.push(topA, bottomB, topB, topA, bottomA, bottomB);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const curtain = new THREE.Mesh(geometry, materials.water);
  curtain.name = name;
  curtain.receiveShadow = true;
  parent.add(curtain);
}

function addTerracedWater(parent, batches) {
  const waterDepth = 0.005;
  WATER_TIERS.forEach((tier, index) => {
    prism(
      parent,
      materials.stoneEdge,
      crescentBandShape(tier.backRadius, tier.frontRadius),
      PLAZA_Y - 0.001,
      tier.level - waterDepth - PLAZA_Y + 0.001,
      `crescent-tier-${index + 1}-stone-basin`,
    );
    prism(
      parent,
      materials.water,
      crescentBandShape(
        tier.backRadius + 0.026,
        tier.frontRadius - 0.026,
        WATER_HALF_ANGLE - 0.006,
      ),
      tier.level - waterDepth,
      waterDepth,
      `crescent-tier-${index + 1}-water`,
    );
    addArcBank(batches, tier.frontRadius, tier.level + 0.001);
    if (index === 0) addArcBank(batches, tier.backRadius, tier.level + 0.001);
    if (index < WATER_TIERS.length - 1) {
      addArcCurtain(
        parent,
        tier.frontRadius,
        tier.level + 0.001,
        WATER_TIERS[index + 1].level + 0.001,
        `crescent-tier-${index + 1}-curved-cascade`,
      );
    }
  });
}

function addPalm(parent, batches, x, z, height, index) {
  const baseY = LAWN_Y;
  const leanX = Math.sin(index * 1.71) * 0.055;
  const leanZ = Math.cos(index * 1.23) * 0.035;
  const crown = new THREE.Vector3(x + leanX, baseY + height * 0.73, z + leanZ);
  for (let segment = 0; segment < 8; segment++) {
    const t1 = segment / 8;
    const t2 = (segment + 1) / 8;
    batches.rod(
      materials.trunk,
      [x + leanX * t1, baseY + height * 0.73 * t1, z + leanZ * t1],
      [x + leanX * t2, baseY + height * 0.73 * t2, z + leanZ * t2],
      0.043 - segment * 0.0012,
    );
  }

  const vertices = [];
  for (let frond = 0; frond < 10; frond++) {
    const angle = index * 0.37 + frond * TAU / 10;
    const direction = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
    const side = new THREE.Vector3(-Math.sin(angle), 0, Math.cos(angle));
    const end = crown.clone().addScaledVector(direction, height * 0.38);
    end.y -= height * 0.12;
    const pointAt = (t) => {
      const point = crown.clone().lerp(end, t);
      point.y += Math.sin(t * Math.PI) * height * 0.085;
      return point;
    };
    for (let segment = 0; segment < 5; segment++) {
      const t = segment / 5;
      const p = pointAt(t);
      const q = pointAt((segment + 1) / 5);
      const span = height * 0.074 * (1 - t * 0.80);
      const edgeA = p.clone().addScaledVector(side, span);
      const edgeB = p.clone().addScaledVector(side, -span);
      edgeA.y -= 0.018;
      edgeB.y -= 0.018;
      vertices.push(
        p.x, p.y, p.z, edgeA.x, edgeA.y, edgeA.z, q.x, q.y, q.z,
        p.x, p.y, p.z, edgeB.x, edgeB.y, edgeB.z, q.x, q.y, q.z,
      );
      batches.rod(materials.leaves, p, q, 0.0055);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  const leaves = new THREE.Mesh(geometry, materials.leaves);
  leaves.name = `palm-${index + 1}-fronds`;
  leaves.castShadow = true;
  leaves.receiveShadow = true;
  parent.add(leaves);
  batches.box(materials.trunk, [crown.x, crown.y - 0.035, crown.z], [0.065, 0.075, 0.060], index * 0.37);
}

function addPalms(parent, batches) {
  const palms = [];
  for (const side of [-1, 1]) {
    palmRowControls(side).forEach(([x, z], index) => {
      palms.push([x, z, 1.06 + ((index + (side > 0 ? 2 : 0)) % 4) * 0.075]);
    });
  }
  palms.forEach(([x, z, height], index) => addPalm(parent, batches, x, z, height, index));
  return palms.length;
}

function addPerson(batches, x, y, z, index) {
  const cloth = CLOTHING[index % CLOTHING.length];
  const stride = index % 2 === 0 ? 0.008 : -0.008;
  batches.rod(cloth, [x, y + 0.048, z], [x, y + 0.129, z], 0.024);
  const head = new THREE.Object3D();
  head.position.set(x, y + 0.151, z);
  head.updateMatrix();
  batches.add(PERSON_HEAD, materials.people, head.matrix.clone());
  batches.rod(materials.darkSteel, [x - 0.010, y + 0.053, z], [x - 0.017, y + 0.004, z + stride], 0.008);
  batches.rod(materials.darkSteel, [x + 0.010, y + 0.053, z], [x + 0.018, y + 0.004, z - stride], 0.008);
  batches.rod(cloth, [x - 0.022, y + 0.116, z], [x - 0.038, y + 0.077, z + stride], 0.0075);
  batches.rod(cloth, [x + 0.022, y + 0.116, z], [x + 0.038, y + 0.080, z - stride], 0.0075);
}

function addPeople(batches) {
  const entrance = [
    [-1.10, 1.64, PLAZA_Y],
    [-0.68, 1.85, PLAZA_Y],
    [-0.22, 1.96, PLAZA_Y],
    [0.30, 1.88, PLAZA_Y],
    [0.78, 1.70, PLAZA_Y],
    [1.14, 1.98, PLAZA_Y],
  ];
  const waterSides = [
    [-2.90, 2.12, PLAZA_Y],
    [-2.90, 2.54, PLAZA_Y],
    [2.90, 2.12, PLAZA_Y],
    [2.90, 2.54, PLAZA_Y],
  ];
  const waterFront = [-1.80, -0.62, 0.62, 1.80].map((x) => [
    x,
    frontWalkZ(x),
    PATH_Y,
  ]);
  const park = [];
  for (const side of [-1, 1]) {
    const walk = wingWalkPoints(side);
    for (const index of [18, 36, 50]) {
      park.push([walk[index].x, walk[index].z, PATH_Y]);
    }
  }
  const people = [...entrance, ...waterSides, ...waterFront, ...park];
  people.forEach(([x, z, y], index) => {
    // Reject the complete bank footprint, inflated for a person's body and the spill lip.
    if (isCrescentZone(x, z, 0.070)) {
      throw new Error(`Person ${index + 1} intersects the crescent pool or its bank at (${x}, ${z})`);
    }
    addPerson(batches, x, y, z, index);
  });
  return people.length;
}

function addBenches(parent, batches) {
  let count = 0;
  for (const side of [-1, 1]) {
    const x = side * 3.0;
    const z = -1.72;
    roundedBox(parent, materials.stoneEdge, 1.55, 0.045, 0.38, x, PLAZA_Y + 0.0225, z, 0.012);
    for (const foot of [-0.52, 0.52]) {
      batches.box(materials.darkSteel, [x + foot, 0.072, z], [0.065, 0.055, 0.22]);
    }
    for (let slat = 0; slat < 6; slat++) {
      batches.box(materials.trunk, [x - 0.63 + slat * 0.252, 0.104, z], [0.218, 0.025, 0.31]);
    }
    batches.box(materials.darkSteel, [x, 0.135, z - 0.145], [1.42, 0.18, 0.025]);
    for (let slat = 0; slat < 3; slat++) {
      batches.box(materials.trunk, [x, 0.105 + slat * 0.047, z - 0.163], [1.46, 0.031, 0.025]);
    }
    count++;
  }
  return count;
}

function addBollards(batches) {
  let count = 0;
  for (const side of [-1, 1]) {
    for (const z of [-1.05, 1.05]) {
      const x = side * 1.85;
      batches.rod(materials.steel, [x, PLAZA_Y, z], [x, 0.285, z], 0.021);
      batches.rod(materials.light, [x - 0.065, 0.285, z], [x + 0.065, 0.285, z], 0.024);
      batches.box(materials.darkSteel, [x, PLAZA_Y + 0.008, z], [0.075, 0.016, 0.075]);
      count++;
    }
  }
  return count;
}

export function addSite(parent, batches) {
  const ownsBatches = !batches;
  const batcher = batches || new GeometryBatches();
  const site = new THREE.Group();
  site.name = 'Dubai Frame park and cascading entrance water';

  addPlaza(site);
  addPavingJoints(batcher);
  addParkPaths(site);
  addLawnsAndHedges(site, batcher);
  addTerracedWater(site, batcher);
  const palms = addPalms(site, batcher);
  const people = addPeople(batcher);
  const benches = addBenches(site, batcher);
  const bollards = addBollards(batcher);

  if (ownsBatches) batcher.flush(site);
  parent.add(site);
  const counts = { people, palms, benches, bollards };
  site.userData.siteCounts = counts;
  return counts;
}
