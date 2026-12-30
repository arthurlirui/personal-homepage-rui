import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { getSiteLayout, loadCarModel, loadPbrAssets, loadTreeVariants, rebuildSite } from './site.js';
import { createWalkerSystem } from './pedestrians.js';
import { createWaterSystem } from './water.js';

// 四座地标：两座原生 GLB（Opus / 平安）＋ 两座程序化 Three.js 模型
// （world-landmarks 哈利法塔、dubai-frame 迪拜相框；模块逐字节复制自各自源项目）。
// 程序化模型源单位为展示单位，运行时按公开实际高度缩放（哈利法塔 828 m、
// 迪拜相框 150 m）；GLB 本身为米制，按实测高度校验。所有模型只做陈列归一，
// 不修改、不重导出任何源模型。
const BUILDINGS = [
  {
    id: 'khalifa',
    kind: 'procedural',
    module: './procedural/burj-khalifa/burj-khalifa-complex.js',
    factory: 'createBurjKhalifaComplex',
    source: 'world-landmarks',
    index: '01',
    name: '哈利法塔',
    nameEn: 'BURJ KHALIFA',
    meta: '迪拜 · SOM · 2010',
    height: 828,
    heightLabel: '828 M',
    targetHeight: 828,
    rawExpected: [7.0, 8.2],
    note: '三翼塔楼 24 个独立退台、中央六角核心与多段桅杆；含裙楼、入口亭与喷泉场地。',
  },
  {
    id: 'opus',
    kind: 'glb',
    file: 'models/opus.glb',
    index: '02',
    name: 'Opus 大厦',
    nameEn: 'OPUS TOWER',
    meta: '迪拜 · 扎哈·哈迪德建筑事务所 · 2020',
    height: 92.7,
    heightLabel: '≈90 M',
    expected: [86, 99],
    note: '镜面立方体内的八层自由曲面空腔与离地 71 米的三层天桥。',
  },
  {
    id: 'frame',
    kind: 'procedural',
    module: './procedural/dubai-frame/frame.js',
    factory: 'createDubaiFrame',
    source: 'dubai-frame',
    index: '03',
    name: '迪拜相框',
    nameEn: 'DUBAI FRAME',
    meta: '迪拜 · 金色相框 · 2018',
    height: 150,
    heightLabel: '150 M',
    targetHeight: 150,
    rawExpected: [7.0, 8.2],
    note: '150 米高、93 米宽的金色相框：两腿与上下横梁围合天空，圆环密铺表皮与透明步道。',
  },
  {
    id: 'pingan',
    kind: 'glb',
    file: 'models/pingan.glb',
    index: '04',
    name: '平安金融中心',
    nameEn: 'PING AN FINANCE CENTER',
    meta: '深圳 · KPF · 2017',
    height: 599.1,
    heightLabel: '599.1 M',
    expected: [588, 608],
    note: '四面人字形竖向构件、向上收分的塔冠与 562.2 米观景环廊。',
  },
];

const GALLERY_HEIGHT = 320; // 等高陈列模式下四座地标的统一展示高度
const PLOT_GAP = 70;        // 相邻地块之间的通道宽（米 / 展示单位）
const DAY_COLOUR = new THREE.Color(0xc4d7e2);
const NIGHT_COLOUR = new THREE.Color(0x0d2032);

const $ = (id) => document.getElementById(id);
const state = {
  view: 'trio',
  building: null,
  night: false,
  rotate: false,
  scaleMode: 'real',
  buildings: 0,
  meshes: 0,
  triangles: 0,
  materials: 0,
  drawCalls: 0,
  heights: {},
  show: false,
  showTime: 0,
  showAct: 0,
  showActName: '',
  beams: 0,
  site: null,
  walkerCount: 0,
  walkersEnabled: true,
};
let renderer, scene, camera, controls, environment;
let sunlight, hemisphere, fill;
const towerRoot = new THREE.Group();
const siteRoot = new THREE.Group();
let walkers = null;
let water = null;
const towers = []; // { config, holder, model, baseSize, realHeight, label, plinth }
const baseLights = [];
const rigs = []; // 每塔射灯装置 { holder, units:[{ head, lens, spot, beam, target }], height, groundRadius }
const showClock = new THREE.Clock();

function toast(message) {
  const element = $('toast');
  clearTimeout(toast.timer);
  element.textContent = message;
  element.hidden = false;
  toast.timer = setTimeout(() => { element.hidden = true; }, 2600);
}

/* ---------- 天空环境：与 pingan demo 相同的柔和渐变 + 低对比太阳瓣 ---------- */
function buildSkyEnvironment() {
  const skyScene = new THREE.Scene();
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      zenith: { value: new THREE.Color(0x7f9db6) },
      horizon: { value: new THREE.Color(0xdde7ec) },
      ground: { value: new THREE.Color(0x55605f) },
      sunDirection: { value: new THREE.Vector3(-260, 900, 520).normalize() },
      sunTint: { value: new THREE.Color(1.35, 1.28, 1.12) },
    },
    vertexShader: [
      'varying vec3 vDirection;',
      'void main() {',
      '  vDirection = position;',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}',
    ].join('\n'),
    fragmentShader: [
      'varying vec3 vDirection;',
      'uniform vec3 zenith;',
      'uniform vec3 horizon;',
      'uniform vec3 ground;',
      'uniform vec3 sunDirection;',
      'uniform vec3 sunTint;',
      'void main() {',
      '  vec3 direction = normalize(vDirection);',
      '  float height = direction.y;',
      '  vec3 sky = mix(horizon, zenith, smoothstep(0.0, 0.62, height));',
      '  vec3 colour = height >= 0.0 ? sky : mix(horizon, ground, smoothstep(0.0, -0.32, height));',
      '  float glow = pow(max(dot(direction, sunDirection), 0.0), 8.0);',
      '  gl_FragColor = vec4(colour + sunTint * glow, 1.0);',
      '}',
    ].join('\n'),
  });
  skyScene.add(new THREE.Mesh(new THREE.SphereGeometry(40, 24, 16), material));
  return skyScene;
}

function setupRenderer() {
  const viewport = $('viewport');
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  viewport.prepend(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', '可拖动环绕的三座地标 GLB 模型');
  renderer.domElement.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    $('renderError').textContent = 'WebGL 上下文已丢失。请关闭其它占用显存的页面后重试。';
    $('unsupported').hidden = false;
    window.__ready = false;
  });
  camera = new THREE.PerspectiveCamera(40, viewport.clientWidth / viewport.clientHeight, 0.1, 14000);
  scene = new THREE.Scene();
  scene.background = DAY_COLOUR.clone();
  scene.fog = new THREE.Fog(DAY_COLOUR.clone(), 1400, 6200);
  const pmrem = new THREE.PMREMGenerator(renderer);
  environment = pmrem.fromScene(buildSkyEnvironment(), 0.05).texture;
  scene.environment = environment;
  pmrem.dispose();
  hemisphere = new THREE.HemisphereLight(0xe5f2fc, 0x899894, 1.7);
  scene.add(hemisphere);
  sunlight = new THREE.DirectionalLight(0xfff3da, 3.4);
  sunlight.position.set(-260, 900, 520);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  sunlight.shadow.bias = -0.00008;
  sunlight.shadow.normalBias = 0.25;
  scene.add(sunlight, sunlight.target);
  fill = new THREE.DirectionalLight(0xc3dfef, 1.1);
  fill.position.set(280, 420, -260);
  scene.add(fill);
  scene.add(towerRoot, siteRoot);
  walkers = createWalkerSystem(scene);
  water = createWaterSystem();
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.rotateSpeed = 0.45;
  controls.zoomSpeed = 0.78;
  controls.panSpeed = 0.75;
  controls.minDistance = 0.5;
  controls.maxDistance = 4200;
  controls.maxPolarAngle = Math.PI * 0.96;
  controls.autoRotateSpeed = 0.32;
  controls.addEventListener('start', () => setRotate(false));
  window.addEventListener('resize', resize);
}

function resize() {
  const viewport = $('viewport');
  if (!renderer || !camera) return;
  camera.aspect = viewport.clientWidth / viewport.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(viewport.clientWidth, viewport.clientHeight);
  render();
}

/* ---------- 装载与归一 ---------- */
function inspectModel(config, model) {
  const materialSet = new Set();
  let localMeshes = 0;
  model.traverse((object) => {
    if (!object.isMesh) return;
    localMeshes += 1;
    object.castShadow = true;
    object.receiveShadow = true;
    state.meshes += 1;
    const count = object.geometry.index ? object.geometry.index.count : object.geometry.attributes.position.count;
    state.triangles += (count / 3) * (object.isInstancedMesh ? object.count : 1);
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    for (const material of materials) {
      if (!material) continue;
      // 记录原始自发光强度，夜景统一放大；白天可无损恢复。
      material.userData.baseEmissiveIntensity = material.emissiveIntensity ?? 1;
      material.userData.litMaterial = (material.emissiveMap !== null && material.emissiveMap !== undefined)
        || (material.emissive && material.emissive.getHex() !== 0);
      if (material.transmission > 0) object.castShadow = false; // 透空玻璃不投实体影
      material.envMapIntensity = material.envMapIntensity > 0 ? material.envMapIntensity : 0.7;
      materialSet.add(material);
    }
    object.userData.materials = materials;
  });
  if (!localMeshes) throw new Error(`${config.name} 模型中没有可用网格`);
  // 归一：楼底贴 y=0，平面中心归原点；后续只对 holder 缩放与平移。
  const raw = new THREE.Box3().setFromObject(model);
  const finite = [raw.min.x, raw.min.y, raw.min.z, raw.max.x, raw.max.y, raw.max.z].every(Number.isFinite);
  if (raw.isEmpty() || !finite) throw new Error(`${config.name} 模型包围盒无效`);
  const size = raw.getSize(new THREE.Vector3());
  const rawHeight = size.y;
  let realScale = 1;
  let realHeight = rawHeight;
  if (config.targetHeight) {
    // 程序化模型：源文件是展示单位，按公开实际高度等比缩放。
    if (rawHeight < config.rawExpected[0] || rawHeight > config.rawExpected[1]) {
      throw new Error(`${config.name} 程序化模型原始高度 ${rawHeight.toFixed(3)} 不在预期区间 ${config.rawExpected.join('–')} 内`);
    }
    realScale = config.targetHeight / rawHeight;
    realHeight = config.targetHeight;
  } else if (rawHeight < config.expected[0] || rawHeight > config.expected[1]) {
    throw new Error(`${config.name} 模型高度 ${rawHeight.toFixed(2)} m 不在公开高度区间 ${config.expected.join('–')} m 内`);
  }
  model.position.set(-(raw.min.x + raw.max.x) / 2, -raw.min.y, -(raw.min.z + raw.max.z) / 2);
  const holder = new THREE.Group();
  holder.name = `tower-${config.id}`;
  holder.add(model);
  towerRoot.add(holder);
  const label = buildLabel(config);
  towers.push({ config, holder, model, baseSize: size, realHeight, realScale, rawHeight, label });
  state.heights[config.id] = Number(realHeight.toFixed(2));
  state.materials += materialSet.size;
}

function buildLabel(config) {
  const label = document.createElement('div');
  label.className = 'tower-label';
  label.innerHTML = `<b>${config.name}</b><span>${config.heightLabel} · ${config.nameEn}</span>`;
  $('labelLayer').append(label);
  return label;
}

/* ---------- 布局：真实比例 / 等高陈列 ---------- */
function layout() {
  const gallery = state.scaleMode === 'gallery';
  let cursor = 0;
  const spans = [];
  for (const tower of towers) {
    // 等高陈列按原始包围盒高度缩放（程序化模型 rawHeight 为展示单位），真实比例用 realScale。
    const scale = gallery ? GALLERY_HEIGHT / tower.rawHeight : tower.realScale;
    tower.holder.scale.setScalar(scale);
    const width = tower.baseSize.x * scale;
    const depth = tower.baseSize.z * scale;
    spans.push({ tower, width, depth, x: cursor + width / 2 });
    cursor += width + PLOT_GAP;
  }
  const totalWidth = Math.max(cursor - PLOT_GAP, 1);
  const maxDepth = Math.max(...spans.map((s) => s.depth));
  for (const span of spans) {
    span.tower.holder.position.set(span.x - totalWidth / 2, 0, 0);
  }
  rebuildPlinths(spans, totalWidth, maxDepth);
  state.site = rebuildSite(siteRoot, towers, state.scaleMode);
  if (walkers) {
    walkers.setLayout(getSiteLayout());
    state.walkerCount = walkers.count;
  }
  scene.updateMatrixWorld(true);
  water.updateCameraWaveScale();
  refitStage(totalWidth, maxDepth);
  placeRigs();
}

function rebuildPlinths(spans, totalWidth, maxDepth) {
  // 台基石板：顶面 0.05 m 略高于场地草面，避免与地面共面闪烁；铺装、绿化由 site.js 负责。
  for (const tower of towers) tower.plinth?.removeFromParent();
  towerRoot.userData.plaza?.removeFromParent();
  towerRoot.userData.ring?.removeFromParent();
  for (const span of spans) {
    const margin = state.scaleMode === 'gallery' ? 22 : 34;
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(span.width + margin * 2, 1.6, span.depth + margin * 2),
      new THREE.MeshStandardMaterial({ color: 0xcfd6d8, roughness: 0.82 }),
    );
    plinth.position.set(span.tower.holder.position.x, -0.75, 0);
    plinth.receiveShadow = true;
    towerRoot.add(plinth);
    span.tower.plinth = plinth;
  }
}

function refitStage(totalWidth, maxDepth) {
  // 阳光与阴影相机按当前陈列范围收紧，避免 828 米塔用固定视锥丢失细影。
  const spread = Math.max(totalWidth, maxDepth) * 0.72 + 120;
  Object.assign(sunlight.shadow.camera, { left: -spread, right: spread, top: spread, bottom: -spread, near: 120, far: 2600 });
  sunlight.shadow.camera.updateProjectionMatrix();
  sunlight.target.position.set(0, 0, 0);
  for (const light of baseLights) light.removeFromParent();
  baseLights.length = 0;
  for (const tower of towers) {
    const light = new THREE.PointLight(0xffd9a0, 0, 150, 1.5);
    light.position.set(tower.holder.position.x, 14, tower.baseSize.z * tower.holder.scale.x * 0.5 + 46);
    scene.add(light);
    baseLights.push(light);
  }
  renderer.shadowMap.needsUpdate = true;
}

/* ---------- 射灯装置与灯光秀 ---------- */
// 每塔三盏真实射灯：灯杆 + 可俯仰灯头 + 窄角 SpotLight + 体积光束锥。
// 白天装置静立不发光；静夜仅正面一盏暖光；表演时按 48 秒四幕编排扫动。
const SHOW_ACTS = [
  { name: '金色曙光 · GOLDEN OVERTURE', duration: 12, pattern: 'rise', palette: [0xffd27a, 0xffe0a3, 0xffc766, 0xffd89a] },
  { name: '蓝紫幻境 · AZURE DREAM', duration: 12, pattern: 'sweep', palette: [0x86b7ff, 0xa08bff, 0x6f8dff, 0x8fe0ff] },
  { name: '热情狂欢 · VIVID PULSE', duration: 12, pattern: 'chase', palette: [0xff7ab8, 0xff944d, 0xff5e6e, 0xffc24d] },
  { name: '星河同辉 · GRAND FINALE', duration: 12, pattern: 'finale', palette: [0xfff3d0, 0xbfe6ff, 0xffe9a9, 0xe8dcff] },
];
const LAMP_HEIGHT = 4.6;
const beamDirection = new THREE.Vector3();
const beamUp = new THREE.Vector3(0, 1, 0);
const beamTarget = new THREE.Vector3();

function buildBeamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      beamColor: { value: new THREE.Color(0xffd27a) },
      beamOpacity: { value: 0 },
    },
    vertexShader: [
      'varying vec2 vUv;',
      'void main() {',
      '  vUv = uv;',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}',
    ].join('\n'),
    fragmentShader: [
      'varying vec2 vUv;',
      'uniform vec3 beamColor;',
      'uniform float beamOpacity;',
      'void main() {',
      // 沿光轴从灯头强到远端弱，边缘用周向正弦略软化，避免硬边锥面。
      '  float axial = pow(1.0 - vUv.y, 1.35);',
      '  float rim = 0.82 + 0.18 * sin(vUv.x * 6.28318);',
      '  gl_FragColor = vec4(beamColor, beamOpacity * axial * rim);',
      '}',
    ].join('\n'),
  });
}

function buildRigs() {
  towers.forEach((tower, towerIndex) => {
    const group = new THREE.Group();
    group.name = `rig-${tower.config.id}`;
    const units = [];
    for (let j = 0; j < 3; j++) {
      const angle = (j / 3) * Math.PI * 2 + towerIndex * 0.42;
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.24, LAMP_HEIGHT, 10),
        new THREE.MeshStandardMaterial({ color: 0x2b3238, roughness: 0.55, metalness: 0.65 }),
      );
      mast.position.set(Math.cos(angle) * 1, LAMP_HEIGHT / 2, Math.sin(angle) * 1);
      mast.castShadow = true;
      group.add(mast);
      const head = new THREE.Group();
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.62, 1.15, 14),
        new THREE.MeshStandardMaterial({ color: 0x323a42, roughness: 0.4, metalness: 0.8 }),
      );
      barrel.rotation.x = Math.PI / 2;
      head.add(barrel);
      const lens = new THREE.Mesh(
        new THREE.CircleGeometry(0.42, 16),
        new THREE.MeshBasicMaterial({ color: 0x20262c, side: THREE.DoubleSide }),
      );
      lens.position.z = 0.6;
      head.add(lens);
      head.position.set(mast.position.x, LAMP_HEIGHT, mast.position.z);
      group.add(head);
      const spot = new THREE.SpotLight(0xffd27a, 0, 600, 0.19, 0.5, 1.0);
      spot.position.copy(head.position);
      group.add(spot, spot.target);
      const beam = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 40, 1, true), buildBeamMaterial());
      beam.frustumCulled = false;
      beam.visible = false;
      group.add(beam);
      units.push({ mast, head, lens, spot, beam, angle, globe: barrel });
    }
    rigs.push({ tower, group, units, height: 1, groundRadius: 1 });
    scene.add(group);
  });
}

function placeRigs() {
  for (const rig of rigs) {
    const tower = rig.tower;
    const scale = tower.holder.scale.x;
    rig.height = tower.rawHeight * scale;
    rig.groundRadius = 0.5 * Math.hypot(tower.baseSize.x * scale, tower.baseSize.z * scale);
    rig.group.position.set(tower.holder.position.x, 0, tower.holder.position.z);
    const ring = rig.groundRadius * 0.94 + 22;
    for (const unit of rig.units) {
      const x = Math.cos(unit.angle) * ring;
      const z = Math.sin(unit.angle) * ring;
      unit.mast.position.set(x, LAMP_HEIGHT / 2, z);
      unit.head.position.set(x, LAMP_HEIGHT, z);
      unit.spot.position.copy(unit.head.position);
      unit.spot.distance = rig.height * 1.7;
      // 静夜默认照向塔身中段
      unit.spot.target.position.set(0, rig.height * 0.52, 0);
      unit.head.lookAt(unit.spot.target.position);
    }
  }
}

function aimUnit(unit, rig, target, color, intensity, opacity) {
  beamTarget.copy(target);
  unit.spot.target.position.copy(target);
  unit.spot.color.set(color);
  unit.spot.intensity = intensity;
  unit.head.lookAt(target);
  unit.lens.material.color.set(color).multiplyScalar(intensity > 0 ? 1 : 0.08);
  beamDirection.copy(unit.head.position).sub(target);
  const length = beamDirection.length();
  beamDirection.normalize();
  unit.beam.position.copy(unit.head.position).add(target).multiplyScalar(0.5);
  unit.beam.quaternion.setFromUnitVectors(beamUp, beamDirection);
  unit.beam.scale.set(length * 0.16, length, length * 0.16);
  unit.beam.material.uniforms.beamColor.value.set(color);
  unit.beam.material.uniforms.beamOpacity.value = opacity;
  unit.beam.visible = opacity > 0.005;
  // 光程越长衰减越多，按长度补偿强度，90 米与 828 米塔面照度保持一致。
  unit.spot.intensity = intensity * Math.max(length, 1) / 100;
  // 熄灭的射灯从 WebGL 灯光列表剔除，避免日间为 9 盏无效聚光灯编译材质。
  unit.spot.visible = intensity > 0.005;
}

function updateStaticRigs() {
  // 非表演状态：白天熄灭，静夜仅保留正面那盏暖光射灯。
  for (const rig of rigs) {
    rig.units.forEach((unit, index) => {
      const lit = state.night && index === 0;
      aimUnit(unit, rig, beamTarget.set(0, rig.height * 0.52, 0), 0xffd9a0,
        lit ? 320 : 0, 0);
    });
  }
}

function updateShow() {
  const cycle = state.showTime % 48;
  const actIndex = Math.min(Math.floor(cycle / 12), 3);
  const act = SHOW_ACTS[actIndex];
  const actT = (cycle - actIndex * 12) / 12;
  state.showAct = actIndex;
  state.showActName = act.name;
  $('showActText').textContent = `${String(actIndex + 1).padStart(2, '0')} / 04 · ${act.name}`;
  $('showProgress').style.width = `${((cycle / 48) * 100).toFixed(1)}%`;
  const beat = cycle * Math.PI * 2;
  rigs.forEach((rig, towerIndex) => {
    const H = rig.height;
    rig.units.forEach((unit, j) => {
      let intensity = 0;
      let opacity = 0;
      let color = act.palette[j % act.palette.length];
      let targetY = H * 0.55;
      let targetX = 0;
      let targetZ = 0;
      if (act.pattern === 'rise') {
        // 四塔依次点亮，光束从裙脚缓缓爬升到塔冠。
        const towerOn = THREE.MathUtils.smoothstep(actT, towerIndex * 0.07, towerIndex * 0.07 + 0.16);
        const climb = THREE.MathUtils.clamp(actT * 1.2 - j * 0.07, 0, 1);
        targetY = H * (0.16 + 0.78 * climb);
        intensity = 950 * towerOn;
        opacity = 0.42 * towerOn;
      } else if (act.pattern === 'sweep') {
        // 蓝紫光束上下往复扫面，水平小幅摆动。
        targetY = H * (0.5 + 0.34 * Math.sin(beat * 0.9 + j * 1.7 + towerIndex));
        targetX = rig.groundRadius * 0.28 * Math.sin(beat * 0.5 + j * 2.1);
        intensity = 900;
        opacity = 0.4;
      } else if (act.pattern === 'chase') {
        // 四塔轮值主秀（每塔 3 秒），其余塔弱光陪跑；每塔一种主题色。
        const activeTower = Math.floor(cycle / (12 / rigs.length)) % rigs.length;
        const pulse = 0.6 + 0.4 * Math.sin(beat * 3 + j * 2);
        const lead = activeTower === towerIndex;
        color = act.palette[towerIndex % act.palette.length];
        targetY = H * (0.42 + 0.22 * Math.sin(beat * 1.4 + j));
        intensity = (lead ? 1150 : 220) * pulse;
        opacity = (lead ? 0.5 : 0.16) * pulse;
      } else {
        // 终幕：同辉白金，光束绕塔缓转，末 15% 渐暗收束。
        const sway = beat * 0.16 + j * (Math.PI * 2 / 3);
        targetY = H * (0.66 + 0.08 * Math.sin(beat * 0.4));
        targetX = rig.groundRadius * 0.34 * Math.cos(sway);
        targetZ = rig.groundRadius * 0.34 * Math.sin(sway);
        const fade = actT > 0.85 ? (1 - actT) / 0.15 : 1;
        intensity = 1050 * fade;
        opacity = 0.46 * fade;
      }
      aimUnit(unit, rig, beamTarget.set(targetX, targetY, targetZ), color, intensity, opacity);
    });
  });
}

function setShow(active) {
  if (active && !state.night) setNight(true);
  state.show = active;
  if (active) {
    state.showTime = 0;
    showClock.getDelta();
    updateShow();
  } else {
    state.showActName = '';
    updateStaticRigs();
  }
  $('showButton').setAttribute('aria-pressed', String(active));
  $('showStatus').hidden = !active;
  render();
}

function seekShow(time) {
  state.showTime = Math.max(0, time);
  if (state.show) {
    updateShow();
    render();
  }
}

/* ---------- 相机：按包围盒动态取景 ---------- */
function towerBox(tower) {
  return new THREE.Box3().setFromObject(tower.holder);
}

function frameBox(box, { azimuth = 34, elevation = 13, margin = 1.14, fov = 40 } = {}) {
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  camera.fov = fov;
  camera.updateProjectionMatrix();
  const vFov = THREE.MathUtils.degToRad(fov);
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  // 宽 / 高分别拟合（包围球法会被 828 米塔的对角线推远，小体量建筑几乎不可见）。
  const halfFootprint = Math.hypot(size.x, size.z) / 2;
  const distH = (size.y / 2) / Math.tan(vFov / 2);
  const distW = halfFootprint / Math.tan(hFov / 2);
  const distance = Math.max(distH, distW, 10) * margin;
  const az = THREE.MathUtils.degToRad(azimuth);
  const el = THREE.MathUtils.degToRad(elevation);
  camera.position.set(
    center.x + distance * Math.cos(el) * Math.sin(az),
    center.y + distance * Math.sin(el),
    center.z + distance * Math.cos(el) * Math.cos(az),
  );
  controls.target.copy(center);
  controls.maxDistance = Math.max(distance * 4, 800);
  controls.update();
}

const VIEW_NOTES = {
  trio: '哈利法塔（world-landmarks 程序化）、Opus、迪拜相框（dubai-frame 程序化）\n与平安金融中心按真实米制同框陈列，可切换等高陈列逐栋细读。',
  focus: (c) => `${c.note}\n公开数据陈列，非施工图复刻。`,
  base: (c) => `${c.name}近地仰视：入口与基座尺度。\n相机贴近地面，透视夸大竖向线条。`,
  detail: (c) => `${c.name}中段细节：材质与构件分格。\n展示级重建，分格节奏不代表制造清单。`,
};

function setView(name, buildingId = null) {
  state.view = name;
  state.building = buildingId;
  let note = VIEW_NOTES.trio;
  if (name === 'trio') {
    const box = new THREE.Box3();
    for (const tower of towers) box.union(towerBox(tower));
    frameBox(box, { azimuth: 33, elevation: 13, margin: 1.12, fov: 42 });
  } else {
    const tower = towers.find((t) => t.config.id === buildingId);
    if (!tower) return;
    const box = towerBox(tower);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const groundRadius = 0.5 * Math.hypot(size.x, size.z);
    if (name === 'focus') {
      frameBox(box, { azimuth: 30, elevation: 11, margin: 1.22, fov: 40 });
    } else if (name === 'base') {
      camera.fov = 52;
      camera.updateProjectionMatrix();
      const distance = groundRadius * 2.3 + size.y * 0.16;
      camera.position.set(tower.holder.position.x + distance * 0.72, Math.max(4, size.y * 0.035), distance * 0.7);
      controls.target.set(center.x, size.y * 0.46, center.z);
      controls.maxDistance = distance * 4;
      controls.update();
    } else if (name === 'detail') {
      camera.fov = 46;
      camera.updateProjectionMatrix();
      const distance = groundRadius * 1.7 + 14;
      camera.position.set(tower.holder.position.x + distance * 0.62, size.y * 0.62, distance * 0.79);
      controls.target.set(center.x, size.y * 0.63, center.z);
      controls.maxDistance = distance * 4;
      controls.update();
    }
    note = (VIEW_NOTES[name] || VIEW_NOTES.focus)(tower.config);
  }
  $('sceneDescription').innerHTML = note.replaceAll('\n', '<br>');
  document.querySelectorAll('.building-card').forEach((card) => {
    const active = buildingId && card.dataset.building === buildingId;
    card.classList.toggle('active', Boolean(active));
  });
  document.querySelectorAll('.building-card-views button').forEach((button) => {
    const active = button.dataset.building === buildingId && button.dataset.kind === name;
    button.setAttribute('aria-pressed', String(active));
  });
  updateStatsBar();
  balanceViewLighting();
  setRotate(state.rotate);
  render();
}

/* ---------- 光照 ---------- */
function balanceViewLighting() {
  renderer.toneMappingExposure = state.night ? 1.0 : 1.15;
  sunlight.intensity = state.night ? 0.3 : 3.4;
  hemisphere.intensity = state.night ? 0.42 : 1.7;
  fill.intensity = state.night ? 0.42 : 1.1;
  for (const light of baseLights) light.intensity = state.night ? 90 : 0;
}

function setNight(night) {
  state.night = night;
  scene.background.copy(night ? NIGHT_COLOUR : DAY_COLOUR);
  scene.fog.color.copy(night ? NIGHT_COLOUR : DAY_COLOUR);
  scene.fog.near = night ? 900 : 1400;
  scene.fog.far = night ? 4600 : 6200;
  balanceViewLighting();
  renderer.shadowMap.needsUpdate = true;
  for (const root of [towerRoot, siteRoot]) root.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    for (const material of object.userData.materials || []) {
      if (material.userData.litMaterial) {
        material.emissiveIntensity = night
          ? Math.max((material.userData.baseEmissiveIntensity ?? 1) * 2.6, 1.8)
          : material.userData.baseEmissiveIntensity ?? 1;
      }
      material.envMapIntensity = night
        ? (material.transmission > 0 ? 0.5 : 0.32)
        : (material.transmission > 0 ? 0.9 : 0.7);
    }
  });
  if (!night && state.show) {
    // 切回日间自动谢幕，避免白天光束悬空。
    state.show = false;
    state.showActName = '';
    $('showButton').setAttribute('aria-pressed', 'false');
    $('showStatus').hidden = true;
  }
  if (state.show) updateShow(); else updateStaticRigs();
  for (const [id, value] of [['dayButton', !night], ['nightButton', night]]) $(id).setAttribute('aria-pressed', String(value));
  render();
}

function setRotate(rotate) {
  state.rotate = rotate;
  if (controls) {
    controls.autoRotate = rotate;
    controls.autoRotateSpeed = 0.32;
  }
  $('rotateButton').setAttribute('aria-pressed', String(rotate));
  render();
}

function setScaleMode(mode) {
  if (mode === state.scaleMode) return;
  state.scaleMode = mode;
  const gallery = mode === 'gallery';
  for (const [id, value] of [['realScaleButton', !gallery], ['galleryScaleButton', gallery], ['scaleButton', !gallery]]) {
    $(id).setAttribute('aria-pressed', String(value));
  }
  $('scaleButton').childNodes[0].textContent = gallery ? '等高陈列 ' : '真实比例 ';
  $('scaleFact').textContent = gallery ? `等高陈列 · ${GALLERY_HEIGHT} 单位` : '真实米制';
  layout();
  setView(state.view, state.building);
  toast(gallery ? '等高陈列：三塔统一展示高度，便于逐栋细读' : '真实比例：恢复 828 / ≈90 / 599.1 米的原始对比');
}

/* ---------- 统计与标签 ---------- */
function updateStatsBar() {
  const scaleNote = state.scaleMode === 'gallery' ? 'GALLERY SCALE' : 'REAL SCALE';
  const heights = towers.map((t) => t.config.heightLabel).join(' / ');
  $('geometryStats').textContent = `${scaleNote} · ${state.meshes.toLocaleString()} MESHES / ${Math.round(state.triangles).toLocaleString()} TRIANGLES · ${heights} · 3 × NATIVE GLB`;
}

const projected = new THREE.Vector3();
function updateLabels() {
  if (document.hidden) return;
  for (const tower of towers) {
    const box = towerBox(tower);
    const shownHeight = box.max.y - box.min.y;
    projected.set((box.min.x + box.max.x) / 2, box.max.y + shownHeight * 0.045 + 8, (box.min.z + box.max.z) / 2);
    projected.project(camera);
    const behind = projected.z > 1 || projected.z < -1;
    tower.label.classList.toggle('active', state.building === tower.config.id);
    if (behind || document.body.classList.contains('ui-hidden')) {
      tower.label.style.display = 'none';
      continue;
    }
    const viewport = $('viewport');
    tower.label.style.display = 'block';
    tower.label.style.left = `${(projected.x * 0.5 + 0.5) * viewport.clientWidth}px`;
    tower.label.style.top = `${(-projected.y * 0.5 + 0.5) * viewport.clientHeight}px`;
  }
}

function render() {
  if (!renderer || !scene || !camera) return;
  renderer.render(scene, camera);
  state.drawCalls = renderer.info.render.calls;
  updateLabels();
}

function animate() {
  requestAnimationFrame(animate);
  if (document.hidden || !renderer) return;
  const dt = Math.min(showClock.getDelta(), 0.1);
  if (state.show) {
    state.showTime += dt;
    updateShow();
  }
  if (walkers) walkers.update(dt);
  if (water) water.update(dt);
  const changed = controls.update();
  if (changed || controls.autoRotate || state.show || (walkers && walkers.active) || (water && water.stats.animated)) render();
}

/* ---------- 界面 ---------- */
function buildCards() {
  const container = $('buildingCards');
  container.replaceChildren();
  const kinds = [['focus', '全景'], ['base', '基座仰视'], ['detail', '中段细节']];
  towers.forEach((tower, towerIndex) => {
    const card = document.createElement('section');
    card.className = 'building-card';
    card.dataset.building = tower.config.id;
    const head = document.createElement('div');
    head.className = 'building-card-head';
    head.innerHTML = `<b>${tower.config.index}</b><strong>${tower.config.name}</strong><em>${tower.config.heightLabel}</em>`;
    const meta = document.createElement('p');
    meta.className = 'building-card-meta';
    meta.textContent = tower.config.meta;
    const views = document.createElement('div');
    views.className = 'building-card-views';
    kinds.forEach(([kind, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.building = tower.config.id;
      button.dataset.kind = kind;
      button.textContent = label;
      button.addEventListener('click', () => setView(kind, tower.config.id));
      views.append(button);
    });
    card.append(head, meta, views);
    container.append(card);
    const shortcut = document.createElement('small');
    shortcut.className = 'card-shortcut';
    shortcut.textContent = `机位键 ${towerIndex + 1} / ${towerIndex + 5} · Shift+${towerIndex + 1} 细部`;
    card.append(shortcut);
  });
}

function wireInterface() {
  $('dayButton').addEventListener('click', () => setNight(false));
  $('nightButton').addEventListener('click', () => setNight(true));
  $('walkerButton').addEventListener('click', () => setWalkers(!state.walkersEnabled));
  $('showButton').addEventListener('click', () => setShow(!state.show));
  $('realScaleButton').addEventListener('click', () => setScaleMode('real'));
  $('galleryScaleButton').addEventListener('click', () => setScaleMode('gallery'));
  $('scaleButton').addEventListener('click', () => setScaleMode(state.scaleMode === 'real' ? 'gallery' : 'real'));
  $('rotateButton').addEventListener('click', () => setRotate(!state.rotate));
  $('resetButton').addEventListener('click', () => setView('trio'));
  $('snapshotButton').addEventListener('click', () => {
    render();
    const anchor = document.createElement('a');
    anchor.href = renderer.domElement.toDataURL('image/png');
    anchor.download = `landmark-trio-${state.view}-${state.scaleMode}-${state.night ? 'night' : 'day'}.png`;
    anchor.click();
    toast('当前相机画面已导出 PNG');
  });
  $('reloadButton').addEventListener('click', () => location.reload());
  document.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    const key = event.key.toLowerCase();
    const order = towers.map((tower) => tower.config.id);
    const focusIndex = Number(event.key) - 1;
    const baseIndex = Number(event.key) - 5;
    if (focusIndex >= 0 && focusIndex < order.length) setView(event.shiftKey ? 'detail' : 'focus', order[focusIndex]);
    else if (baseIndex >= 0 && baseIndex < order.length) setView('base', order[baseIndex]);
    else if (key === 'n') setNight(!state.night);
    else if (key === 'r') setRotate(!state.rotate);
    else if (key === 's') setScaleMode(state.scaleMode === 'real' ? 'gallery' : 'real');
    else if (key === 'l') setShow(!state.show);
    else if (key === 'p') setWalkers(!state.walkersEnabled);
    else if (key === 'h') document.body.classList.toggle('ui-hidden');
    else if (event.key === '0') setView('trio');
  });
}

window.__trio = {
  state,
  getState: () => ({ ...state }),
  setView,
  setNight,
  setRotate,
  setScaleMode,
  setShow,
  seekShow,
  // 自由机位（截图取证 / 调试用）：直接指定相机位置与观察目标。
  setCamera(position, target) {
    camera.position.set(position[0], position[1], position[2]);
    controls.target.set(target[0], target[1], target[2]);
    controls.maxDistance = Math.max(controls.maxDistance, camera.position.distanceTo(controls.target) * 4);
    controls.update();
    render();
  },
  get scene() { return scene; },
  get camera() { return camera; },
  get renderer() { return renderer; },
  get towers() { return towers; },
  // 供自动化断言用的只读辅助（模块内持有 THREE，页面上下文不可直接引用）。
  towerBoxInfo(index) {
    const tower = towers[index];
    if (!tower) return null;
    const box = towerBox(tower);
    return {
      id: tower.config.id,
      size: box.getSize(new THREE.Vector3()).toArray(),
      center: box.getCenter(new THREE.Vector3()).toArray(),
      min: box.min.toArray(),
      max: box.max.toArray(),
    };
  },
  boxOf(object) {
    const box = new THREE.Box3().setFromObject(object);
    return { size: box.getSize(new THREE.Vector3()).toArray(), min: box.min.toArray(), max: box.max.toArray() };
  },
  get walkers() { return walkers; },
  get water() { return water; },
  setWalkers(enabled) {
    if (walkers) walkers.setEnabled(enabled);
    state.walkersEnabled = Boolean(enabled);
    $('walkerButton')?.setAttribute('aria-pressed', String(state.walkersEnabled));
    render();
  },
  projectPoint(x, y, z) {
    const point = new THREE.Vector3(x, y, z).project(camera);
    const viewport = $('viewport');
    return { x: (point.x * 0.5 + 0.5) * viewport.clientWidth, y: (-point.y * 0.5 + 0.5) * viewport.clientHeight, z: point.z };
  },
};

async function start() {
  wireInterface();
  setupRenderer();
  try {
    const loader = new GLTFLoader();
    const progress = BUILDINGS.map(() => ({ loaded: 0, total: 0, done: false }));
    const describe = () => {
      const loaded = progress.reduce((sum, p) => sum + p.loaded, 0);
      const total = progress.reduce((sum, p) => sum + (p.total || 0), 0);
      const done = progress.filter((p) => p.done).length;
      $('loadProgress').max = BUILDINGS.length;
      $('loadProgress').value = done;
      $('loadDetail').textContent = `已就绪 ${done} / ${BUILDINGS.length} 座 · GLB ${(loaded / 1024 / 1024).toFixed(1)}${total ? ` / ${(total / 1024 / 1024).toFixed(1)}` : ''} MiB`;
    };
    describe();
    const models = await Promise.all(BUILDINGS.map(async (config, index) => {
      if (config.kind === 'glb') {
        const asset = await loader.loadAsync(config.file, (event) => {
          if (event.lengthComputable) {
            progress[index].loaded = event.loaded;
            progress[index].total = event.total;
            describe();
          }
        });
        progress[index].done = true;
        describe();
        return asset.scene;
      }
      // 程序化模型：动态载入副本模块并调用其工厂（源项目展示单位，稍后按实际高度缩放）。
      const procedural = await import(config.module);
      const factory = procedural[config.factory];
      if (typeof factory !== 'function') throw new Error(`${config.name} 程序化模块缺少工厂 ${config.factory}`);
      const model = factory();
      progress[index].done = true;
      describe();
      return model;
    }));
    models.forEach((model, index) => inspectModel(BUILDINGS[index], model));
    water.attach(towers);
    state.water = { ...water.stats };
    $('loadDetail').textContent = '正在栽种花园与行道树（ProcThreeTree）…';
    await new Promise((resolve) => setTimeout(resolve, 30));
    await loadTreeVariants();
    await loadPbrAssets();
    await loadCarModel();
    state.buildings = towers.length;
    state.triangles = Math.round(state.triangles);
    if (state.buildings !== BUILDINGS.length) throw new Error('地标数量不完整');
    buildCards();
    buildRigs();
    state.beams = rigs.reduce((sum, rig) => sum + rig.units.length, 0);
    layout();
    setView('trio');
    setNight(false);
    render();
    animate();
    $('loading').hidden = true;
    $('loadProgress').value = $('loadProgress').max;
    window.__ready = true;
  } catch (error) {
    console.error('Landmark trio failed to load:', error);
    $('loading').hidden = true;
    $('renderError').textContent = `${error.message}\n请确认 models/ 下 GLB 与 js/procedural 程序化模块完整。`;
    $('unsupported').hidden = false;
    window.__ready = false;
    window.__trioError = String(error.stack || error);
  }
}

start();
