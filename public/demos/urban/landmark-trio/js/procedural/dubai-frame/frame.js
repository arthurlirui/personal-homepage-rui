import * as THREE from 'three';
import { materials, GeometryBatches, box, roundedBox, cylinder } from './materials.js';
import { addSite } from './site.js';

const HEIGHT = 15;
const WIDTH = 9.3;
const LEG_WIDTH = 0.95;
const LEG_DEPTH = 1.38;
const LEG_X = (WIDTH - LEG_WIDTH) / 2;
const TOP_RAIL_HEIGHT = 0.95;
const BOTTOM_RAIL_HEIGHT = 1.30;
const BASE_FLOOR = BOTTOM_RAIL_HEIGHT;
const SKY_FLOOR = HEIGHT - TOP_RAIL_HEIGHT;
const LEG_FLOORS = 44;
const LEG_BASE = 0.25;
const SIDE_SURFACE = LEG_WIDTH / 2 + 0.064;
const SIDE_GLASS_WIDTH = 0.48;
const CLEAR_WIDTH = Number((WIDTH - LEG_WIDTH * 2).toFixed(2));
const FRAME_OUTER_Z = LEG_DEPTH / 2;
const FRAME_INNER_Z = LEG_DEPTH / 2;
const FRAME_MID_Z = LEG_DEPTH / 2;
const FRAME_SLOPE = 0;
const LEG_SHELL_DEPTH = 1.00;
const FRAME_CORNER_RADIUS = 0.035;
const FRAME_INNER_RADIUS = 0.020;
const OBSERVATION_WINDOW_HEIGHT = 0.30;
const OBSERVATION_MULLION_WIDTH = 0.008;
const ROOF_GUARDRAIL_HEIGHT = 0.080;
const WALKWAY_GLASS_PANELS = 24;
const WALKWAY_PEOPLE = 10;
const WALKWAY_SPAN = 6.72;

function addPerson(parent, x, y, z, index, batches) {
  const clothColors = [0xe9deca, 0x314b61, 0x5b6548, 0x806246];
  const clothing = new THREE.MeshStandardMaterial({ color: clothColors[index % clothColors.length], roughness: 0.87 });
  cylinder(parent, clothing, 0.028, 0.029, 0.105, x, y + 0.097, z, 8);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), materials.people);
  head.position.set(x, y + 0.164, z); head.castShadow = true; parent.add(head);
  batches.rod(materials.darkSteel, [x - 0.01, y + 0.045, z], [x - 0.017, y, z + 0.006], 0.009);
  batches.rod(materials.darkSteel, [x + 0.01, y + 0.045, z], [x + 0.018, y, z - 0.005], 0.009);
  batches.rod(clothing, [x - 0.024, y + 0.13, z], [x - 0.040, y + 0.078, z + 0.006], 0.009);
  batches.rod(clothing, [x + 0.024, y + 0.13, z], [x + 0.038, y + 0.083, z - 0.008], 0.009);
}

function roundedRectangle(width, depth, radius) {
  const x = width / 2, z = depth / 2;
  const r = Math.min(radius, x * 0.35, z * 0.35);
  const shape = new THREE.Shape();
  shape.moveTo(-x + r, -z);
  shape.lineTo(x - r, -z);
  shape.quadraticCurveTo(x, -z, x, -z + r);
  shape.lineTo(x, z - r);
  shape.quadraticCurveTo(x, z, x - r, z);
  shape.lineTo(-x + r, z);
  shape.quadraticCurveTo(-x, z, -x, z - r);
  shape.lineTo(-x, -z + r);
  shape.quadraticCurveTo(-x, -z, -x + r, -z);
  return shape;
}

const panelGeometryCache = new Map();
function plateGeometry(width, height, depth, corner = 0.004) {
  const key = `${width}:${height}:${depth}:${corner}`;
  if (!panelGeometryCache.has(key)) {
    const geometry = new THREE.ExtrudeGeometry(roundedRectangle(width, height, corner), {
      depth, steps: 1, bevelEnabled: false, curveSegments: 5,
    });
    geometry.translate(0, 0, -depth / 2);
    panelGeometryCache.set(key, geometry);
  }
  return panelGeometryCache.get(key);
}

function panel(batches, material, position, width, height, depth = 0.024, corner = 0.004, rotation = 0) {
  const transform = new THREE.Object3D();
  transform.position.set(...position);
  if (Array.isArray(rotation)) transform.rotation.set(...rotation);
  else transform.rotation.y = rotation;
  transform.updateMatrix();
  batches.add(plateGeometry(width, height, depth, corner), material, transform.matrix.clone());
}

function roundedPrism(parent, material, width, height, depth, x, baseY, z, radius) {
  const geometry = new THREE.ExtrudeGeometry(roundedRectangle(width, depth, radius), {
    depth: height, steps: 1, bevelEnabled: false, curveSegments: 6,
  });
  geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, baseY, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function legPose(legX, offset, y, face, lift) {
  const rotation = face === 1 ? Math.atan(-Math.sign(legX) * FRAME_SLOPE) : Math.PI + Math.atan(-Math.sign(legX) * FRAME_SLOPE);
  return {
    position: [legX + offset, y, face * (FRAME_MID_Z + lift)],
    rotation,
  };
}

function legPanel(batches, material, legX, offset, y, face, lift, width, height, depth, corner = 0.004) {
  const pose = legPose(legX, offset, y, face, lift);
  panel(batches, material, pose.position, width, height, depth, corner, pose.rotation);
}

function railPose(bottomY, x, y, face, lift) {
  return {
    position: [x, y, face * (FRAME_MID_Z + lift)],
    rotation: face === 1 ? 0 : Math.PI,
  };
}

function railPanel(batches, material, bottomY, x, y, face, lift, width, height, depth, corner = 0.004) {
  const pose = railPose(bottomY, x, y, face, lift);
  panel(batches, material, pose.position, width, height, depth, corner, pose.rotation);
}

function frameCorner(corner, theta, inner = false) {
  const radius = inner ? FRAME_INNER_RADIUS : FRAME_CORNER_RADIUS;
  const minX = inner ? -WIDTH / 2 + LEG_WIDTH : -WIDTH / 2;
  const maxX = inner ? WIDTH / 2 - LEG_WIDTH : WIDTH / 2;
  const minY = inner ? BASE_FLOOR + radius : radius;
  const maxY = inner ? SKY_FLOOR - radius : HEIGHT - radius;
  const centres = [
    [minX + radius, minY, Math.PI],
    [maxX - radius, minY, -Math.PI / 2],
    [maxX - radius, maxY, 0],
    [minX + radius, maxY, Math.PI / 2],
  ];
  const [x, y, start] = centres[corner];
  return new THREE.Vector3(x + Math.cos(start + theta) * radius, y + Math.sin(start + theta) * radius, 0);
}

function addPlanarFrameSkin(parent) {
  let tiles = 0;
  // Keep closed-tile topology, but do not smooth triangular end-seam shading into X-shaped highlights.
  const facadeGold = materials.ringGold.clone();
  facadeGold.flatShading = true;
  for (const face of [-1, 1]) {
    const positions = [], uvs = [], indices = [], lookup = new Map();
    function vertex(point) {
      const key = point.map((value) => value.toFixed(6)).join(',');
      if (!lookup.has(key)) {
        lookup.set(key, positions.length / 3);
        positions.push(...point);
        // One tile spans one model unit, so the ring pattern never restarts per part.
        uvs.push(point[0], point[1]);
      }
      return lookup.get(key);
    }
    function quad(a, b, c, d) {
      const points = [a, b, c, d];
      for (let i = 1; i < points.length - 1; i++) indices.push(vertex(points[0]), vertex(points[i]), vertex(points[i + 1]));
    }
    function tile(a, b, c, d) {
      const surface = [a, b, c, d].map((point) => [point[0], point[1], FRAME_OUTER_Z]);
      const back = surface.map((point) => [point[0], point[1], point[2] - 0.018]);
      const faces = [
        [surface[0], surface[1], surface[2], surface[3]],
        [back[0], back[3], back[2], back[1]],
        [back[0], back[1], surface[1], surface[0]],
        [surface[3], surface[2], back[2], back[3]],
        [surface[0], surface[3], back[3], back[0]],
        [back[1], back[2], surface[2], surface[1]],
      ];
      for (const facePoints of faces) {
        const points = facePoints.map((point) => [point[0], point[1], face * point[2]]);
        if (face === -1) points.reverse();
        quad(...points);
      }
      tiles++;
    }
    const outer = [], inner = [];
    for (let corner = 0; corner < 4; corner++) {
      for (let step = 0; step <= 24; step++) {
        outer.push(frameCorner(corner, step * Math.PI / 48));
        inner.push(frameCorner(corner, step * Math.PI / 48, true));
      }
    }
    for (let i = 0; i < outer.length; i++) {
      if (i % 25 === 11) continue;
      const next = (i + 1) % outer.length;
      const a = outer[i], b = outer[next];
      const c = inner[next], d = inner[i];
      if (a.distanceTo(b) < 1e-8 || c.distanceTo(d) < 1e-8) continue;
      tile([a.x, a.y, FRAME_OUTER_Z], [b.x, b.y, FRAME_OUTER_Z], [c.x, c.y, FRAME_INNER_Z], [d.x, d.y, FRAME_INNER_Z]);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, facadeGold);
    mesh.name = `planar-gold-skin-${face}`;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = {
      cornerSeams: 4,
      closedTiles: true,
      outerCornerRadius: FRAME_CORNER_RADIUS,
      innerCornerRadius: FRAME_INNER_RADIUS,
    };
    parent.add(mesh);
  }
  return { cornerSeams: 4, tiles };
}

function addSideGoldBand(parent, legX, facing, zCenter, label) {
  const height = SKY_FLOOR - LEG_BASE;
  const bandWidth = (LEG_DEPTH - SIDE_GLASS_WIDTH) / 2;
  const thickness = 0.024;
  const surfaceX = legX + facing * SIDE_SURFACE;
  const geometry = new THREE.BoxGeometry(thickness, height, bandWidth);
  const positions = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < positions.count; i++) {
    uv.setXY(i, zCenter + positions.getZ(i), LEG_BASE + height / 2 + positions.getY(i));
  }
  uv.needsUpdate = true;
  const mesh = new THREE.Mesh(geometry, materials.ringGold);
  mesh.name = `planar-side-gold-${label}-${facing}-${Math.sign(zCenter)}`;
  mesh.position.set(surfaceX - facing * thickness / 2, LEG_BASE + height / 2, zCenter);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

function addLeg(parent, batches, legX, label) {
  const height = SKY_FLOOR - LEG_BASE;
  const floorHeight = height / LEG_FLOORS;
  roundedBox(parent, materials.stoneEdge, LEG_WIDTH + 0.48, 0.17, LEG_DEPTH + 0.60, legX, 0.115, 0, 0.025);
  roundedBox(parent, materials.goldPanel, LEG_WIDTH + 0.22, 0.10, LEG_DEPTH + 0.31, legX, 0.218, 0, 0.018);
  const wall = roundedPrism(parent, materials.goldShadow, LEG_WIDTH + 0.012, height, LEG_SHELL_DEPTH, legX, LEG_BASE, 0, FRAME_CORNER_RADIUS);
  wall.name = `closed-envelope-${label}`;
  wall.userData = { closed: true, height, width: LEG_WIDTH + 0.012, depth: LEG_SHELL_DEPTH };

  for (const facing of [-1, 1]) {
    const surfaceX = legX + facing * SIDE_SURFACE;
    const rotation = facing * Math.PI / 2;
    for (const zSide of [-1, 1]) {
      const bandWidth = (LEG_DEPTH - SIDE_GLASS_WIDTH) / 2;
      addSideGoldBand(parent, legX, facing, zSide * (SIDE_GLASS_WIDTH / 2 + bandWidth / 2), label);
    }
    panel(batches, materials.glassDark, [surfaceX - facing * 0.013, LEG_BASE + height / 2, 0], SIDE_GLASS_WIDTH, height, 0.026, 0.003, rotation);
    for (let floor = 0; floor < LEG_FLOORS; floor += 2) {
      const seamY = LEG_BASE + floor * floorHeight;
      batches.box(materials.darkSteel, [surfaceX + facing * 0.003, seamY, 0], [0.006, 0.006, SIDE_GLASS_WIDTH + 0.006]);
    }
  }
  for (const face of [-1, 1]) {
    for (const edge of [-1, 1]) {
      legPanel(batches, materials.goldPanel, legX, edge * (LEG_WIDTH / 2 - 0.015), LEG_BASE + height / 2, face, 0.024, 0.026, height, 0.028, 0.003);
    }
  }
  roundedPrism(parent, materials.ringGold, LEG_WIDTH + 0.060, TOP_RAIL_HEIGHT, LEG_DEPTH + 0.060, legX, SKY_FLOOR, 0, FRAME_CORNER_RADIUS);
  for (const y of [LEG_BASE + 0.05, BASE_FLOOR - 0.030, SKY_FLOOR - 0.030]) {
    // Flat, horizontal fascia only: no bevelled end pieces can read as diagonal bracing.
    box(parent, materials.goldPanel, LEG_WIDTH + 0.060, 0.030, LEG_DEPTH + 0.030, legX, y + 0.015, 0);
  }
  return { sideGlassBands: 2 };
}

function addRoofGuardrail(batches) {
  const bottom = HEIGHT + 0.006;
  const top = bottom + ROOF_GUARDRAIL_HEIGHT;
  const edgeX = WIDTH / 2 - 0.10;
  const edgeZ = LEG_DEPTH / 2 - 0.07;
  for (const z of [-edgeZ, edgeZ]) {
    for (let post = 0; post <= 30; post++) {
      const x = -edgeX + post * (edgeX * 2) / 30;
      batches.rod(materials.goldShadow, [x, bottom, z], [x, top, z], 0.0035);
    }
    batches.rod(materials.goldShadow, [-edgeX, top, z], [edgeX, top, z], 0.004);
  }
  for (const x of [-edgeX, edgeX]) {
    for (let post = 1; post < 4; post++) {
      const z = -edgeZ + post * (edgeZ * 2) / 4;
      batches.rod(materials.goldShadow, [x, bottom, z], [x, top, z], 0.0035);
    }
    batches.rod(materials.goldShadow, [x, top, -edgeZ], [x, top, edgeZ], 0.004);
  }
}

function addRoofEquipment(parent, batches) {
  const units = [[-1.55, -0.18], [1.55, -0.18], [-1.55, 0.20], [1.55, 0.20]];
  for (const [x, z] of units) {
    batches.box(materials.steel, [x, HEIGHT + 0.027, z], [0.40, 0.054, 0.32]);
    cylinder(parent, materials.darkSteel, 0.075, 0.075, 0.010, x, HEIGHT + 0.060, z, 12);
  }
}

function addHorizontalFrame(parent, batches, bottomY, elevated) {
  const railHeight = elevated ? TOP_RAIL_HEIGHT : BOTTOM_RAIL_HEIGHT;
  const middleY = bottomY + railHeight / 2;
  if (elevated) {
    roundedBox(parent, materials.ringGold, WIDTH + 0.040, 0.070, LEG_DEPTH + 0.040, 0, HEIGHT - 0.035, 0, 0.012);
    for (const z of [-0.555, 0.555]) {
      roundedBox(parent, materials.goldShadow, CLEAR_WIDTH + 0.32, 0.085, 0.230, 0, bottomY + 0.073, z, 0.012);
    }
    for (const face of [-1, 1]) {
      batches.box(materials.goldPanel, [0, bottomY + 0.025, face * (LEG_DEPTH / 2 + 0.010)], [CLEAR_WIDTH, 0.026, 0.026]);
    }
  } else {
    roundedPrism(parent, materials.goldShadow, WIDTH, BOTTOM_RAIL_HEIGHT, LEG_SHELL_DEPTH, 0, 0, 0, FRAME_CORNER_RADIUS);
    for (const y of [0.035, BOTTOM_RAIL_HEIGHT - 0.035]) {
      roundedBox(parent, materials.goldPanel, WIDTH + 0.040, 0.050, LEG_DEPTH + 0.040, 0, y, 0, 0.012);
    }
  }

  for (const side of [-1, 1]) {
    const cap = box(parent, materials.ringGold, 0.060, railHeight, LEG_DEPTH + 0.060, side * (WIDTH / 2 + 0.006), middleY, 0);
    cap.name = `${elevated ? 'upper' : 'lower'}-frame-closed-end-${side}`;
    panel(batches, materials.ringGold, [side * (WIDTH / 2 + 0.040), middleY, 0], LEG_DEPTH + 0.018, railHeight - 0.10, 0.022, 0.005, side * Math.PI / 2);
  }

  if (elevated) {
    const windowY = bottomY + railHeight * 0.60;
    for (const face of [-1, 1]) {
      railPanel(batches, materials.glassDark, bottomY, 0, windowY, face, 0.026, CLEAR_WIDTH, OBSERVATION_WINDOW_HEIGHT, 0.018, 0.003);
      for (let mullion = 0; mullion <= 30; mullion++) {
        const x = -CLEAR_WIDTH / 2 + mullion * CLEAR_WIDTH / 30;
        batches.box(materials.goldShadow, [x, windowY, face * (LEG_DEPTH / 2 + 0.040)], [OBSERVATION_MULLION_WIDTH, OBSERVATION_WINDOW_HEIGHT + 0.004, 0.018]);
      }
      for (const side of [-1, 1]) {
        const offset = side * (OBSERVATION_WINDOW_HEIGHT / 2 + 0.008);
        batches.box(materials.goldShadow, [0, windowY + offset, face * (LEG_DEPTH / 2 + 0.038)], [CLEAR_WIDTH + 0.03, 0.010, 0.020]);
      }
    }

    const span = WALKWAY_SPAN;
    const bayWidth = span / WALKWAY_GLASS_PANELS;
    for (let bay = 0; bay <= WALKWAY_GLASS_PANELS; bay += 2) {
      const x = -span / 2 + bay * bayWidth;
      batches.box(materials.goldShadow, [x, bottomY + 0.084, 0], [0.014, 0.026, 0.70]);
    }
    for (let bay = 0; bay <= WALKWAY_GLASS_PANELS; bay++) {
      const x = -span / 2 + bay * bayWidth;
      for (const z of [-0.51, 0.51]) {
        panel(batches, materials.goldShadow, [x, bottomY + 0.52, z], 0.018, 0.780, 0.018, 0.003);
      }
    }
    for (let bay = 0; bay < WALKWAY_GLASS_PANELS; bay++) {
      const x = -span / 2 + (bay + 0.5) * bayWidth;
      panel(batches, materials.walkGlass, [x, bottomY + 0.123, 0], bayWidth - 0.017, 0.687, 0.023, 0.005, [Math.PI / 2, 0, 0]);
    }
    for (const z of [-0.52, 0.52]) {
      batches.box(materials.goldShadow, [0, bottomY + 0.064, z], [6.84, 0.070, 0.030]);
      batches.box(materials.goldShadow, [0, bottomY + 0.916, z], [6.84, 0.026, 0.032]);
      batches.box(materials.glass, [0, bottomY + 0.515, z], [6.73, 0.760, 0.018]);
    }
    for (let person = 0; person < WALKWAY_PEOPLE; person++) {
      addPerson(parent, -2.65 + person * 0.58, bottomY + 0.143, person % 2 === 0 ? -0.20 : 0.20, person, batches);
    }
    addRoofGuardrail(batches);
    addRoofEquipment(parent, batches);
  }
  return { walkwayGlass: elevated ? WALKWAY_GLASS_PANELS : 0, walkwayPeople: elevated ? WALKWAY_PEOPLE : 0 };
}

function addEntrance(parent, batches) {
  roundedBox(parent, materials.stone, 2.75, 0.10, 1.80, 0, 0.09, 0.44);
  roundedBox(parent, materials.gold, 2.30, 0.095, 1.46, 0, 1.01, 0.62);
  box(parent, materials.glass, 2.18, 0.69, 0.77, 0, 0.62, 0.34);
  for (const side of [-1, 1]) {
    batches.box(materials.goldLight, [side * 1.03, 0.60, 1.18], [0.055, 0.92, 0.055]);
    for (let door = 0; door < 3; door++) {
      const x = side * (0.10 + door * 0.19);
      batches.box(materials.gold, [x, 0.61, 0.741], [0.018, 0.69, 0.025]);
      batches.box(materials.steel, [x + 0.046, 0.58, 0.775], [0.015, 0.14, 0.024]);
    }
  }
  for (let row = 0; row < 3; row++) {
    batches.box(materials.stoneEdge, [0, 0.036 - row * 0.02, 1.56 + row * 0.16], [2.79 + row * 0.13, 0.065, 0.17]);
  }
}

export function createDubaiFrame() {
  const model = new THREE.Group();
  model.name = 'Dubai Frame';
  const batches = new GeometryBatches();
  let sideGlassBands = 0;
  for (const [label, x] of [['left', -LEG_X], ['right', LEG_X]]) {
    const leg = addLeg(model, batches, x, label);
    sideGlassBands += leg.sideGlassBands;
  }
  addHorizontalFrame(model, batches, 0, false);
  const skyFrame = addHorizontalFrame(model, batches, SKY_FLOOR, true);
  const frameSkin = addPlanarFrameSkin(model);
  addEntrance(model, batches);
  const site = addSite(model, batches);
  batches.flush(model);
  model.scale.setScalar(0.5);
  model.position.y = 0.14;
  model.userData.engineering = {
    referenceProportions: { height: HEIGHT, width: WIDTH },
    structure: 'continuous-planar-frame-with-small-rounded-corner-joints',
    referenceViews: ['02-facade.jpg', '03-bridge.jpg', '04-site.jpg'],
    clearOpening: { width: CLEAR_WIDTH, bottom: BASE_FLOOR, height: Number((SKY_FLOOR - BASE_FLOOR).toFixed(2)), top: SKY_FLOOR },
    closedLegEnvelopes: 2,
    closedFrameEndCaps: 4,
    sideWallRows: LEG_FLOORS,
    cornerRadius: FRAME_CORNER_RADIUS,
    outerFrameCornerRadius: FRAME_CORNER_RADIUS,
    innerFrameCornerRadius: FRAME_INNER_RADIUS,
    cornerSeamsPerFace: frameSkin.cornerSeams,
    totalCornerSeams: frameSkin.cornerSeams * 2,
    closedSkinTiles: frameSkin.tiles,
    cantedColumnDegrees: THREE.MathUtils.radToDeg(Math.atan(FRAME_SLOPE)),
    cantedRailDegrees: THREE.MathUtils.radToDeg(Math.atan(FRAME_SLOPE)),
    planarFacade: true,
    legWidth: LEG_WIDTH,
    legDepth: LEG_DEPTH,
    horizontalFrameRails: 2,
    bottomRailHeight: BOTTOM_RAIL_HEIGHT,
    topRailHeight: TOP_RAIL_HEIGHT,
    lowerFrameBase: 0,
    upperFrameBase: SKY_FLOOR,
    legVerticalFloors: LEG_FLOORS,
    sideGlassBands,
    ringLattice: true,
    glassWalkwayPanels: skyFrame.walkwayGlass,
    skyBridgePeople: skyFrame.walkwayPeople,
    roofGuardrail: true,
    parkPeople: site.people,
    palms: site.palms,
    benches: site.benches,
    bollards: site.bollards,
    metalFacade: 'gold-toned-physical-metal',
    glassWalkway: true,
  };
  let meshes = 0, triangles = 0, instances = 0;
  model.traverse((object) => {
    if (!object.isMesh) return;
    meshes++;
    const count = object.isInstancedMesh ? object.count : 1;
    instances += count;
    const geometry = object.geometry;
    triangles += ((geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3) * count;
  });
  model.userData.stats = { meshes, triangles: Math.round(triangles), instances };
  return model;
}
