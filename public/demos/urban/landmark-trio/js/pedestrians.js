import * as THREE from 'three';

// 行人系统（无外部人物模型）：实例化 4 组几何（头 / 躯干 / 双臂 / 双腿），
// 城市道路导向来自 site.js 最近一次布局。行人在主大道、逐栋迎宾大道与停车场
// 周边自动往返行走，手臂与腿摆合拍，转向平滑。可用 P / "行人"按钮切换停走。
const HUMAN_COLORS = {
  shirt: [0x405675, 0x8c5549, 0xd2bf98, 0x5b6c48, 0x315e8b, 0xc7c3b3, 0x7d4559, 0x3a3d46],
  pants: [0x2c3545, 0x4a3c32, 0x54616a, 0x3b3f46, 0x6d6654, 0x27425a],
  skin: [0xe0b593, 0xc38c64, 0x9c6c4c, 0xf0c39d, 0x7a5140],
};

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = rng(20261227);
const pick = (arr) => arr[Math.floor(random() * arr.length)];
const mix = (a, b, t) => a + (b - a) * t;
const snapAngle = (angle) => {
  while (angle > Math.PI) angle -= Math.PI * 2;
  while (angle < -Math.PI) angle += Math.PI * 2;
  return angle;
};

function buildParts() {
  return {
    head: { geometry: new THREE.SphereGeometry(0.1, 10, 8) },
    torso: { geometry: new THREE.BoxGeometry(0.34, 0.5, 0.19) },
    arm: { geometry: new THREE.CapsuleGeometry(0.038, 0.30, 3, 7) },
    leg: { geometry: new THREE.CapsuleGeometry(0.055, 0.56, 3, 8) },
  };
}

export function createWalkerSystem(scene) {
  const group = new THREE.Group();
  group.name = 'pedestrians';
  scene.add(group);
  const geometries = buildParts();
  const meshes = {};
  let walkers = [];
  let enabled = true;
  let layout = null;
  const dummy = new THREE.Object3D();

  function routeSegment(p0, p1, count, lane = 2.2) {
    const dx = p1[0] - p0[0];
    const dz = p1[1] - p0[1];
    const length = Math.hypot(dx, dz);
    return { kind: 'segment', p0, p1, dx, dz, length, count, lane };
  }
  function routeCorners(corners, count = 2) {
    const length = corners.reduce((sum, _, i) => {
      const a = corners[i];
      const b = corners[(i + 1) % corners.length];
      return sum + Math.hypot(b[0] - a[0], b[1] - a[1]);
    }, 0);
    return { kind: 'loop', corners, length, count, lane: 1.4 };
  }
  function pointOnSegment(route, t, dir, laneOffset) {
    const s = dir >= 0 ? t : 1 - t;
    const x = mix(route.p0[0], route.p1[0], s);
    const z = mix(route.p0[1], route.p1[1], s);
    const yawSeg = Math.atan2(route.dx * dir, route.dz * dir);
    const nx = Math.cos(yawSeg), nz = -Math.sin(yawSeg);
    return { x: x + nx * laneOffset, z: z + nz * laneOffset, yaw: yawSeg };
  }
  function pointOnLoop(route, t, laneOffset) {
    const distance = ((t % 1) + 1) % 1 * route.length;
    let remaining = distance;
    for (let i = 0; i < route.corners.length; i++) {
      const a = route.corners[i];
      const b = route.corners[(i + 1) % route.corners.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const segmentLength = Math.hypot(dx, dz);
      if (remaining > segmentLength) { remaining -= segmentLength; continue; }
      const s = segmentLength ? remaining / segmentLength : 0;
      const x = a[0] + dx * s;
      const z = a[1] + dz * s;
      const yawSeg = Math.atan2(dx, dz);
      const nx = Math.cos(yawSeg), nz = -Math.sin(yawSeg);
      return { x: x + nx * laneOffset, z: z + nz * laneOffset, yaw: yawSeg };
    }
    return { x: route.corners[0][0], z: route.corners[0][1], yaw: 0 };
  }

  // 主大道（10）＋逐栋迎宾大道（每栋 3）＋停车场周边（4）
  function setLayout(info) {
    layout = info;
    walkers = [];
    const newRoutes = [];
    if (info) {
      newRoutes.push(routeSegment([info.promX0 + 24, info.PROM_Z - 1.2], [info.promX1 - 24, info.PROM_Z - 1.2], 10, 1.6));
      for (const plot of info.plots || []) {
        const a0 = plot.frontEdge + 14;
        const zLen = info.promenadeNear - a0;
        if (zLen > 28) {
          newRoutes.push(routeSegment([plot.x, a0 + 4], [plot.x, info.promenadeNear - 6], 3, 1.5));
        }
      }
      if (info.lot) {
        const p = [
          [info.lot.x0 - 4, info.PROM_Z - info.lot.depth / 2 - 4],
          [info.lot.x0 + info.lot.width + 4, info.PROM_Z - info.lot.depth / 2 - 4],
          [info.lot.x0 + info.lot.width + 4, info.PROM_Z + info.lot.depth / 2 + 4],
          [info.lot.x0 - 4, info.PROM_Z + info.lot.depth / 2 + 4],
        ];
        newRoutes.push(routeCorners(p, 4));
      }
    }
    for (const route of newRoutes) {
      for (let i = 0; i < route.count; i++) {
        walkers.push({
          route,
          t: random(),
          speed: 0.6 + random() * 0.65,
          phase: random() * Math.PI * 2,
          yaw: 0,
          side: (random() - 0.5) * route.lane * 2,
          heightScale: 0.92 + random() * 0.12,
          shirt: pick(HUMAN_COLORS.shirt),
          pants: pick(HUMAN_COLORS.pants),
          skin: pick(HUMAN_COLORS.skin),
        });
      }
    }
    rebuildMeshes();
    update(0);
  }

  function rebuildMeshes() {
    for (const key of Object.keys(meshes)) {
      meshes[key].removeFromParent();
      meshes[key].material.dispose();
    }
    const n = walkers.length;
    const definitions = [
      ['head', geometries.head.geometry, n, (w) => w.skin],
      ['torso', geometries.torso.geometry, n, (w) => w.shirt],
      ['arm', geometries.arm.geometry, n * 2, (w) => w.shirt],
      ['leg', geometries.leg.geometry, n * 2, (w) => w.pants],
    ];
    for (const [key, geometry, count, colorOf] of definitions) {
      const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.06 });
      const mesh = new THREE.InstancedMesh(geometry, material, Math.max(count, 1));
      mesh.frustumCulled = false;
      mesh.castShadow = false; // RTC 阴影图是静态构建的，行人不投影避免移动残影
      mesh.receiveShadow = true;
      // 初始站位用同颜色也会导致合法 clear，步帧中逐实例写 matrix。
      for (let i = 0; i < count; i++) {
        const w = walkers[key === 'arm' || key === 'leg' ? Math.floor(i / 2) : i];
        if (w) mesh.setColorAt(i, new THREE.Color(colorOf(w)));
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      meshes[key] = mesh;
      group.add(mesh);
    }
  }

  function setPart(mesh, index, w, position, rotation, scale) {
    dummy.position.set(position[0], position[1], position[2]);
    dummy.rotation.set(rotation[0], rotation[1], rotation[2]);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  }
  const so = (v, yaw) => [Math.cos(yaw) * v[0] + Math.sin(yaw) * v[2], -Math.sin(yaw) * v[0] + Math.cos(yaw) * v[2]];

  function update(dt) {
    if (!enabled || !walkers.length) { group.visible = false; return; }
    group.visible = true;
    for (let i = 0; i < walkers.length; i++) {
      const w = walkers[i];
      const route = w.route;
      if (route.kind === 'segment') {
        w.t += (route.dir ?? (route.dir = random() > 0.5 ? 1 : -1)) * w.speed * dt / route.length;
        if (w.t > 1 || w.t < 0) {
          w.t = Math.max(0, Math.min(1, w.t));
          route.dir = -route.dir;
        }
      } else {
        route.dir = route.dir ?? (route.dir = 1);
        w.t += route.dir * w.speed * dt / route.length;
        if (w.t > 1 || w.t < 0) w.t = ((w.t % 1) + 1) % 1;
      }
      w.phase += dt * (2.2 + w.speed * 1.4);
      const target = route.kind === 'segment' ? pointOnSegment(route, w.t, route.dir, w.side) : pointOnLoop(route, w.t, w.side);
      const desiredYaw = target.yaw;
      w.yaw = desiredYaw + snapAngle(desiredYaw - w.yaw) * Math.min(1, dt * 6);
      w.x = target.x;
      w.z = target.z;
      w.yawInit = w.yaw;
      const bob = Math.sin(w.phase * 2) * 0.014;
      const phaseA = Math.sin(w.phase) * 0.42;
      const phaseB = -phaseA;
      const baseY = 0.1 + bob;
      const yaw = w.yaw;
      const h = w.heightScale;
      // 头
      setPart(meshes.head, i, w, [w.x, baseY + 1.3 * h, w.z], [0, yaw, 0], h);
      // 躯干（轻微前倾）
      setPart(meshes.torso, i, w, [w.x, baseY + 1.0 * h, w.z], [0.04, yaw, 0], h);
      // 双臂：与对侧腿反相摆动
      for (const [side, swing] of [[-1, phaseB], [1, phaseA]]) {
        const armSwing = swing * 0.72;
        const localY = baseY + (1.13 - 0.19 * Math.cos(armSwing)) * h;
        const localZ = -0.19 * Math.sin(armSwing) * h;
        const [ox, oz] = so([side * 0.22 * h, localZ], yaw);
        const index = i * 2 + (side === 1 ? 1 : 0);
        setPart(meshes.arm, index, w, [w.x + ox, localY, w.z + oz], [armSwing, yaw, 0], h);
        const legSwing = side === -1 ? phaseA : phaseB;
        const legY = baseY + (0.70 - 0.33 * Math.cos(legSwing)) * h;
        const legZ = 0.33 * Math.sin(legSwing) * h;
        const [lx, lz] = so([side * 0.085 * h, legZ], yaw);
        setPart(meshes.leg, index, w, [w.x + lx, legY, w.z + lz], [legSwing, yaw, 0], h);
      }
    }
    if (meshes.head) meshes.head.instanceMatrix.needsUpdate = true;
    if (meshes.torso) meshes.torso.instanceMatrix.needsUpdate = true;
    if (meshes.arm) meshes.arm.instanceMatrix.needsUpdate = true;
    if (meshes.leg) meshes.leg.instanceMatrix.needsUpdate = true;
  }

  return {
    update,
    setLayout,
    get list() { return walkers; },
    get count() { return walkers.length; },
    get active() { return enabled && walkers.length > 0; },
    get enabled() { return enabled; },
    setLayoutInfo: setLayout,
    setEnabled(value) { enabled = value; group.visible = value; },
  };
}
