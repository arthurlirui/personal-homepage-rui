import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// 四展位场地设计：地砖铺装、主步行大道、逐栋迎宾大道与入口广场（含铭牌）、
// 停车场（车位线 + 低模车辆）、四大主题花园，以及 ProcThreeTree 程序化树木/灌木。
// 场地按当前布局（真实比例 / 等高陈列）重建；树木变体只生成一次，跨重建共享几何。
const TREE_SPECIES = [
  ['datePalm', 'Date Palm', 7, 9],
  ['bismarck', 'Bismarck Palm', 5, 6],
  ['olive', 'Mediterranean Olive', 21, 6],
  ['bougainvillea', 'Bougainvillea', 9, 3],
  ['oleander', 'Oleander', 14, 2.5],
  ['lavender', 'Lavender', 11, 0.6],
  ['ginkgo', 'Ginkgo', 31, 12],
  ['blackPine', 'Japanese Black Pine', 9, 7],
  ['maple', 'Japanese Maple', 12, 5],
  ['hibiscus', 'Hibiscus', 8, 2],
  ['rosemary', 'Rosemary', 5, 1.25],
];
const TREE_LOD_FACTOR = 0.03; // createMeshLOD 细节系数（约 3% 面数）
let treeGen = null;
let variants = null;

export async function loadTreeVariants() {
  if (variants) return Object.keys(variants).length;
  const mod = await import('../vendor/threejs-tree-gen/index.js');
  treeGen = mod;
  const loaded = {};
  for (const [key, species, seed, height] of TREE_SPECIES) {
    const tree = mod.createTree({ species, seed, height });
    const low = mod.createMeshLOD(tree, TREE_LOD_FACTOR);
    low.traverse((object) => {
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = false;
    });
    // 只保留低模几何；高模几何释放，材质与贴图继续供低模共享。
    tree.children.forEach((child) => child.geometry?.dispose());
    loaded[key] = { species, height, low, tree };
  }
  variants = loaded;
  return Object.keys(variants).length;
}

export function treeVariantCount() {
  return variants ? Object.keys(variants).length : 0;
}

let layoutInfo = null;
export function getSiteLayout() { return layoutInfo; }

/* ---------- 高质量铺装 PBR 贴图（ambientCG，CC0；2K JPG：Color + NormalGL + Roughness） ---------- */
const PBR_SETS = {
  paving: { folder: 'PavingStones136', assetId: 'PavingStones136', tileMeters: 2.2 },
  promenade: { folder: 'PavingStones144', assetId: 'PavingStones144', tileMeters: 2.4 },
  asphalt: { folder: 'Asphalt033', assetId: 'Asphalt033', tileMeters: 2.5 },
};
let pbr = null;

export async function loadPbrAssets() {
  if (pbr) return Object.keys(pbr).length;
  const loader = new THREE.TextureLoader();
  const loaded = {};
  await Promise.all(Object.entries(PBR_SETS).map(async ([key, def]) => {
    // 路径相对本模块解析，固定在 demo 根的 textures/paving/ 下。
    const base = new URL(`../textures/paving/${def.folder}/${def.assetId}_2K-JPG`, import.meta.url).href;
    const [map, normalMap, roughnessMap] = await Promise.all([
      loader.loadAsync(`${base}_Color.jpg`),
      loader.loadAsync(`${base}_NormalGL.jpg`),
      loader.loadAsync(`${base}_Roughness.jpg`),
    ]);
    map.colorSpace = THREE.SRGBColorSpace;
    for (const texture of [map, normalMap, roughnessMap]) {
      texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
      texture.anisotropy = 8;
    }
    loaded[key] = { map, normalMap, roughnessMap, tileMeters: def.tileMeters };
  }));
  pbr = loaded;
  return Object.keys(pbr).length;
}

/* ---------- 停车场车辆：Khronos ToyCar（CC0）GLB ---------- */
let carTemplate = null;
let carTemplateScale = 1;
const tintedCarMaterials = new Map();

export async function loadCarModel() {
  if (carTemplate) return true;
  try {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(new URL('../models/cars/ToyCar.glb', import.meta.url).href);
    const source = gltf.scene;
    // ToyCar 自带一块展示绒布（Fabric，原始 7.4 cm 见方），会撑大包围盒且不属于车辆，
    // 这里整体移除，仅保留 ToyCar 车体 + Glass 车窗两部分。
    const fabricMeshes = [];
    source.traverse((object) => {
      if (object.isMesh && (object.name === 'Fabric' || object.material?.name === 'Fabric')) fabricMeshes.push(object);
    });
    for (const mesh of fabricMeshes) mesh.parent?.remove(mesh);
    source.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(source);
    const size = box.getSize(new THREE.Vector3());
    const lengthAxis = size.x >= size.z ? 'x' : 'z';
    const length = Math.max(size.x, size.z);
    // 归一：底面贴地、平面居中；车长轴统一为 Z（与车位垂直停靠一致）。
    source.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
    const inner = new THREE.Group();
    inner.add(source);
    if (lengthAxis === 'x') inner.rotation.y = Math.PI / 2;
    const template = new THREE.Group();
    template.name = 'toycar-template';
    template.add(inner);
    template.updateMatrixWorld(true);
    template.traverse((object) => {
      if (object.isCamera || /^Camera/.test(object.name || '')) { object.visible = false; return; }
      if (!object.isMesh) return;
      object.castShadow = true;
      object.receiveShadow = true;
      const mats = (Array.isArray(object.material) ? object.material : [object.material]).map((material) => {
        if (!material) return material;
        if (material.name === 'Glass') {
          // glTF transmission 在软件渲染下开销与表现不可控：换稳定透明玻璃。
          material.transmission = 0;
          material.transparent = true;
          material.opacity = 0.35;
          material.color.setHex(0x9fc0d0);
          material.roughness = 0.06;
          material.depthWrite = false;
          material.needsUpdate = true;
        } else if (material.name === 'ToyCar') {
          material.userData.paintColor = material.color.clone(); // 默认白（保留贴图原色），克隆时逐车乘色
          material.userData.litMaterial = false;
        }
        material.envMapIntensity = material.name === 'ToyCar' ? 0.85 : 0.5;
        material.needsUpdate = true;
        return material;
      });
      object.material = Array.isArray(object.material) ? mats : mats[0];
      object.userData.materials = Array.isArray(object.material) ? object.material : [object.material];
    });
    carTemplate = template;
    carTemplateScale = 4.35 / Math.max(length, 1e-4);
    return true;
  } catch (error) {
    console.warn('ToyCar GLB 加载失败，停车场回退低模车辆：', error);
    carTemplate = null;
    return false;
  }
}

function paintMaterialFor(color) {
  if (tintedCarMaterials.has(color)) return tintedCarMaterials.get(color);
  const base = carTemplate.getObjectByName('ToyCar')?.material;
  if (!base) return null;
  const material = (Array.isArray(base) ? base[0] : base).clone();
  material.color.setHex(color);
  material.userData.litMaterial = false;
  material.userData.baseEmissiveIntensity = material.emissiveIntensity ?? 1;
  material.envMapIntensity = 0.85;
  tintedCarMaterials.set(color, material);
  return material;
}

function addToyCar(root, x, z, color, rotY) {
  const clone = carTemplate.clone(true);
  clone.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    const wasArray = Array.isArray(object.material);
    const mats = wasArray ? object.material : [object.material];
    const out = mats.map((material) => (material && material.name === 'ToyCar' ? paintMaterialFor(color) || material : material));
    object.material = wasArray ? out : out[0];
    object.userData.materials = wasArray ? out : [out[0]];
  });
  clone.scale.setScalar(carTemplateScale);
  clone.position.set(x, 0.1, z);
  clone.rotation.y = rotY;
  root.add(clone);
}

/* ---------- 程序化纹理 ---------- */
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = seeded(20261226);

function canvasTexture(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function speckle(ctx, size, count, alpha, light = true, rng = rand) {
  for (let i = 0; i < count; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 0.5 + rng() * 1.6;
    ctx.fillStyle = `rgba(${light ? 255 : 0},${light ? 255 : 0},${light ? 255 : 0},${alpha * rng()})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

const textures = {};
const materials = {};

function buildMaterials() {
  if (materials.paving) return materials;
  const rngSlab = seeded(11);
  textures.slab = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#b9b5ab';
    ctx.fillRect(0, 0, s, s);
    for (let ty = 0; ty < 2; ty++) {
      for (let tx = 0; tx < 2; tx++) {
        const v = 196 + Math.floor(rngSlab() * 16);
        ctx.fillStyle = `rgb(${v},${v - 4},${v - 13})`;
        ctx.fillRect(tx * 128 + 2, ty * 128 + 2, 124, 124);
      }
    }
    speckle(ctx, s, 500, 0.10, false, rngSlab);
  });
  const rngProm = seeded(23);
  textures.promenade = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#a49e92';
    ctx.fillRect(0, 0, s, s);
    const rows = 8; // 8 行 × 0.4 m = 3.2 m? 贴图对应 4.8 m：每列 1.2 m
    const rowH = s / rows;
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (s / 8);
      for (let c = -1; c < 5; c++) {
        const x = offset + c * (s / 4);
        const pick = rngProm();
        const base = pick < 0.16 ? [156, 148, 130] : pick < 0.3 ? [176, 168, 152] : [188 + Math.floor(rngProm() * 16), 183 + Math.floor(rngProm() * 14), 172 + Math.floor(rngProm() * 12)];
        ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
        ctx.fillRect(x + 1, r * rowH + 1, s / 4 - 2, rowH - 2);
      }
    }
    speckle(ctx, s, 400, 0.08, false, rngProm);
  });
  const rngAsphalt = seeded(37);
  textures.asphalt = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#44494d';
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 900, 0.07, true, rngAsphalt);
    speckle(ctx, s, 500, 0.14, false, rngAsphalt);
  });
  const rngLawn = seeded(41);
  textures.lawn = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#6f8c56';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1400; i++) {
      const g = 118 + Math.floor(rngLawn() * 52);
      ctx.fillStyle = `rgba(${g - 34},${g},${g - 56},0.5)`;
      ctx.fillRect(rngLawn() * s, rngLawn() * s, 2, 3 + rngLawn() * 3);
    }
  });
  textures.lawnStriped = canvasTexture(256, (ctx, s) => {
    for (let band = 0; band < 2; band++) {
      ctx.fillStyle = band ? '#78945c' : '#68854f';
      ctx.fillRect(band * 128, 0, 128, s);
    }
    for (let i = 0; i < 900; i++) {
      const g = 120 + Math.floor(rngLawn() * 48);
      ctx.fillStyle = `rgba(${g - 34},${g},${g - 56},0.4)`;
      ctx.fillRect(rngLawn() * s, rngLawn() * s, 2, 3);
    }
  });
  const rngGravel = seeded(53);
  textures.gravel = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#cdbfa2';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 700; i++) {
      const v = 170 + Math.floor(rngGravel() * 60);
      ctx.fillStyle = `rgba(${v},${v - 12},${v - 32},0.55)`;
      ctx.beginPath();
      ctx.arc(rngGravel() * s, rngGravel() * s, 1 + rngGravel() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  const mat = (opts) => new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, ...opts });
  materials.paving = mat({ map: textures.slab });
  materials.promenade = mat({ map: textures.promenade });
  materials.asphalt = mat({ map: textures.asphalt, roughness: 0.96 });
  if (pbr) {
    // 摄影测量 PBR 贴图：颜色 + 法线 + 粗糙度三通道，替换程序化 canvas 平铺色块。
    for (const key of ['paving', 'promenade', 'asphalt']) {
      const set = pbr[key];
      materials[key] = mat({ map: set.map, normalMap: set.normalMap, roughnessMap: set.roughnessMap, roughness: 1.0 });
    }
  }
  materials.paving.userData.tileMeters = pbr?.paving?.tileMeters ?? 4;
  materials.promenade.userData.tileMeters = pbr?.promenade?.tileMeters ?? 4.8;
  materials.asphalt.userData.tileMeters = pbr?.asphalt?.tileMeters ?? 6;
  materials.lawn = mat({ map: textures.lawn });
  materials.lawnStriped = mat({ map: textures.lawnStriped });
  materials.gravel = mat({ map: textures.gravel });
  const rngSoil = seeded(47);
  textures.soil = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#4b3827';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1000; i++) {
      const v = 52 + Math.floor(rngSoil() * 46);
      ctx.fillStyle = 'rgba(' + (v + 18) + ',' + v + ',' + Math.max(v - 18, 20) + ',0.5)';
      ctx.fillRect(rngSoil() * s, rngSoil() * s, 2 + rngSoil() * 3, 2);
    }
  });
  materials.soil = mat({ map: textures.soil, roughness: 0.97 });
  materials.stoneDark = mat({ color: 0x3c444b, roughness: 0.72 });
  materials.stoneMid = mat({ color: 0xb7b4a8, roughness: 0.86 });
  materials.hedge = mat({ color: 0x3f5a35, roughness: 0.95 });
  materials.wood = mat({ color: 0x7a5a3a, roughness: 0.82 });
  materials.metal = mat({ color: 0x2c3338, roughness: 0.5, metalness: 0.65 });
  materials.rock = mat({ color: 0x7d776c, roughness: 0.95 });
  materials.line = mat({ color: 0xf2f0e6, roughness: 0.85 });
  materials.petal = mat({ color: 0xffffff, roughness: 0.8 });
  materials.lampLens = mat({ color: 0xfff3d0, roughness: 0.4 });
  materials.lampLens.emissive = new THREE.Color(0xffd9a0);
  materials.lampLens.emissiveIntensity = 0.35;
  materials.lampLens.userData.litMaterial = true;
  materials.lampLens.userData.baseEmissiveIntensity = 0.35;
  return materials;
}

/* ---------- 共享几何 ---------- */
const geometries = {};
function unitBox() {
  return geometries.unitBox || (geometries.unitBox = new THREE.BoxGeometry(1, 1, 1));
}
function buildSharedGeometries() {
  if (geometries.installed) return;
  geometries.installed = true;
  geometries.pole = new THREE.CylinderGeometry(0.11, 0.16, 5.2, 8);
  geometries.lampHead = new THREE.BoxGeometry(1.1, 0.22, 0.5);
  geometries.lampLens = new THREE.BoxGeometry(0.85, 0.06, 0.32);
  geometries.bollard = new THREE.CylinderGeometry(0.13, 0.16, 0.95, 8);
  geometries.benchSeat = new THREE.BoxGeometry(1.9, 0.09, 0.56);
  geometries.benchBack = new THREE.BoxGeometry(1.9, 0.46, 0.08);
  geometries.flower = new THREE.SphereGeometry(0.5, 6, 5);
  geometries.rock = new THREE.IcosahedronGeometry(1, 1);
  geometries.carBody = new THREE.BoxGeometry(1.9, 0.62, 4.4);
  geometries.carCabin = new THREE.BoxGeometry(1.72, 0.56, 2.2);
  geometries.carWheel = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10);
}

/* ---------- 信号/铭牌纹理 ---------- */
const signMaterials = {};
function signMaterial(config) {
  if (signMaterials[config.id]) return signMaterials[config.id];
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#23303c');
  grad.addColorStop(1, '#161f28');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 384, 512);
  ctx.strokeStyle = '#b99b5e';
  ctx.lineWidth = 5;
  ctx.strokeRect(18, 18, 348, 476);
  ctx.strokeStyle = '#b99b5e66';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 320, 448);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e7c98a';
  ctx.font = '600 22px Inter, "Segoe UI", sans-serif';
  ctx.fillText('ENTRANCE · 入口', 192, 96);
  ctx.fillStyle = '#f5efdf';
  ctx.font = '400 62px Georgia, "Microsoft YaHei", serif';
  ctx.fillText(config.name, 192, 210);
  ctx.fillStyle = '#c8b384';
  ctx.font = '600 25px Inter, "Segoe UI", sans-serif';
  ctx.fillText(config.nameEn, 192, 268);
  ctx.fillStyle = '#f5efdf';
  ctx.font = '400 44px Georgia, serif';
  ctx.fillText(config.heightLabel, 192, 360);
  ctx.fillStyle = '#93a4b0';
  ctx.font = '400 17px Georgia, "Microsoft YaHei", serif';
  ctx.fillText(config.meta, 192, 428);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.55, metalness: 0.1 });
  signMaterials[config.id] = material;
  return material;
}

/* ---------- 重建辅助 ---------- */
const dummy = new THREE.Object3D();
function instanceMatrix(list, x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(0, ry, 0);
  dummy.scale.set(sx, sy, sz);
  dummy.updateMatrix();
  list.push(dummy.matrix.clone());
}
function instanced(group, geometry, material, matrices, { cast = true, receive = true } = {}) {
  if (!matrices.length) return null;
  const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
  matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  group.add(mesh);
  return mesh;
}

function pavingGeometry(group, w, d, tileX, tileZ) {
  const geometry = new THREE.PlaneGeometry(w, d);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / tileX), uv.getY(i) * (d / tileZ));
  group.userData.disposables.push(geometry);
  return geometry;
}
function decal(group, w, d, material, x, y, z, tileX = material.userData.tileMeters ?? 4, tileZ = material.userData.tileMeters ?? 4, extra = {}) {
  const mesh = new THREE.Mesh(pavingGeometry(group, w, d, tileX, tileZ), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  mesh.renderOrder = 1;
  if (!extra.noOffset) {
    // 大场景深度精度不足，铺装贴面用 polygonOffset 防止与草地共面闪烁。
    mesh.material.polygonOffset = true;
    mesh.material.polygonOffsetFactor = -2;
    mesh.material.polygonOffsetUnits = -4;
  }
  group.add(mesh);
  return mesh;
}
function box(group, w, h, d, material, x, y, z, ry = 0) {
  const mesh = new THREE.Mesh(unitBox(), material);
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

const FLOWER_COLORS = {
  warm: [0xffc94d, 0xff9f43, 0xffe08a, 0xff7a59],
  purple: [0xb795ff, 0xd0b8ff, 0x9b7bff, 0xf2ecff],
  rose: [0xff85b3, 0xffb3c8, 0xff6f9c, 0xfff0f4],
  whiteRed: [0xf6f3e8, 0xff6a5e, 0xf6f3e8, 0xd94b3d],
};

/* ---------- 主构建 ---------- */
export function rebuildSite(root, towers, scaleMode) {
  buildMaterials();
  buildSharedGeometries();
  for (const geometry of root.userData.disposables || []) geometry.dispose();
  root.clear();
  root.userData.disposables = [];

  const stats = {
    trees: 0, treeSpecies: treeVariantCount(), lamps: 0, bollards: 0, benches: 0,
    cars: 0, parkingSpaces: 88, flowerClusters: 0, rocks: 0, gardens: 4, beds: 0,
    pbrSets: pbr ? Object.keys(pbr).length : 0,
    roadLanes: 0, laneArrows: 0, crosswalks: 0, curbs: 0, rainGrates: 0,
    roadLength: 0, flowerBeds: 0, herbBeds: 0,
  };
  const bollards = [];
  const plots = towers.map((tower) => {
    const scale = tower.holder.scale.x;
    const width = tower.baseSize.x * scale;
    const depth = tower.baseSize.z * scale;
    const margin = scaleMode === 'gallery' ? 22 : 34;
    return {
      id: tower.config.id, config: tower.config, x: tower.holder.position.x,
      width, depth, margin, frontEdge: depth / 2 + margin, backEdge: -(depth / 2 + margin),
    };
  });
  const minX = Math.min(...plots.map((p) => p.x - p.width / 2));
  const maxX = Math.max(...plots.map((p) => p.x + p.width / 2));
  const maxFront = Math.max(...plots.map((p) => p.frontEdge));
  const minBack = Math.min(...plots.map((p) => p.backEdge));
  const totalWidth = maxX - minX;

  // 主步行大道在全部台基前方；东端接停车场车道。
  const PROM_W = 16;
  const promenadeNear = maxFront + 18;
  const PROM_Z = promenadeNear + PROM_W / 2;
  const lot = { x0: maxX + 46, width: 63, depth: 42, z0: PROM_Z - 21, spacesW: 63 / 22 };
  const lotX1 = lot.x0 + lot.width;

  /* 1) 基底草地 */
  const groundX0 = minX - 200, groundX1 = lotX1 + 170;
  const groundZ0 = minBack - 170, groundZ1 = PROM_Z + 21 + 150;
  const ground = decal(root, groundX1 - groundX0, groundZ1 - groundZ0, materials.lawn,
    (groundX0 + groundX1) / 2, 0, (groundZ0 + groundZ1) / 2, 6, 6, { noOffset: true });
  ground.name = 'site-ground';

  /* 2) 主步行大道 + 两侧草坪带 + 树阵/灯柱/长椅/花带 */
  const promX0 = minX - 90;
  const promX1 = lot.x0 + 6;
  const promLen = promX1 - promX0;
  const promCenterX = (promX0 + promX1) / 2;
  decal(root, promLen, PROM_W, materials.promenade, promCenterX, 0.09, PROM_Z).name = 'promenade';
  const vergeW = 7;
  for (const side of [-1, 1]) {
    decal(root, promLen, vergeW, materials.lawn, promCenterX, 0.055, PROM_Z + side * (PROM_W / 2 + vergeW / 2), 6, 6);
    box(root, promLen, 0.16, 0.3, materials.stoneMid, promCenterX, 0.12, PROM_Z + side * (PROM_W / 2 + 0.1));
  }
  stats.beds += 2;
  const avenueLenOf = (plot) => Math.max(promenadeNear - (plot.frontEdge + 14), 0);
  const PAVE = 0.09;
  const skipPromX = (x) => plots.some((p) => Math.abs(x - p.x) < (avenueLenOf(p) > 24 ? 14 : 26));

  // 主步行大道：单侧同款的粉紫槭树大道（树种与材质色调统一）
  for (const side of [-1, 1]) {
    for (let x = promX0 + 28; x <= promX1 - 24; x += 74) {
      if (skipPromX(x)) continue;
      plant(root, 'maple', x, PROM_Z + side * (PROM_W / 2 + vergeW / 2), {
        rotY: side * 0.6 + x * 0.01, scale: 1.3,
        palette: 0xbb70ad, lodFactor: 0.016,
      }, stats);
    }
  }
  // 灯柱：大道两侧
  const lampPoles = [], lampHeads = [], lampLenses = [];
  for (const side of [-1, 1]) {
    for (let x = promX0 + 12; x <= promX1 - 8; x += 34) {
      if (skipPromX(x)) continue;
      addLamp(lampPoles, lampHeads, lampLenses, x, PROM_Z + side * (PROM_W / 2 - 0.8));
    }
  }
  // 花带（大道两侧草坪内缘）
  const flowerMatrices = [], flowerColors = [];
  scatterFlowers(flowerMatrices, flowerColors, promX0 + 10, promX1 - 20, PROM_Z - (PROM_W / 2 + 5.6), PROM_Z - (PROM_W / 2 + 1.4), FLOWER_COLORS.purple, 3.4, 0.45);
  scatterFlowers(flowerMatrices, flowerColors, promX0 + 10, promX1 - 20, PROM_Z + (PROM_W / 2 + 1.4), PROM_Z + (PROM_W / 2 + 5.6), FLOWER_COLORS.warm, 3.4, 0.45);
  // 长椅：大道草坪内缘
  const benchSeats = [], benchBacks = [], benchBases = [];
  for (let k = 0; k < 8; k++) {
    const x = promX0 + 40 + ((promLen - 90) * k) / 7;
    if (skipPromX(x)) continue;
    const z = PROM_Z - PROM_W / 2 + 1.2;
    instanceMatrix(benchSeats, x, 0.57, z, 1, 1, 1, 0);
    instanceMatrix(benchBacks, x, 0.86, z - 0.28, 1, 1, 1, 0);
    instanceMatrix(benchBases, x, 0.25, z, 1.55, 0.34, 0.42, 0);
    stats.benches += 1;
  }
  instanced(root, geometries.benchSeat, materials.wood, benchSeats);
  instanced(root, geometries.benchBack, materials.wood, benchBacks);
  instanced(root, unitBox(), materials.stoneDark, benchBases);

/* 2b) 城市级柏油支路：PBR 沥青 + 标线 + 斑马线 + 路缘石 + 雨水篦子 + 接入停车场 */
const ROAD_Z = PROM_Z + 55;
const roadX0 = minX - 168;
const roadX1 = lotX1 + 60;
const roadLen = roadX1 - roadX0;
const roadCX = (roadX0 + roadX1) / 2;
stats.roadLength = +roadLen.toFixed(1);
stats.roadLanes = 2;
materials.yellowLine = new THREE.MeshStandardMaterial({ color: 0xe8b83a, roughness: 0.85 });
// 双车道铺装（Asphalt033 PBR）；两侧人行道
 decal(root, roadLen, 10, materials.asphalt, roadCX, 0.072, ROAD_Z, 2.5, 2.5).name = 'city-road';
for (const side of [-1, 1]) {
  decal(root, roadLen, 3.0, materials.paving, roadCX, 0.082, ROAD_Z + side * 7.6, 2.2, 2.2).name = `road-sidewalk-${side}`;
}
// 标线：中央双黄线、两侧白色实线（实例长条）
const roadLineMatrices = [], roadDotMatrices = [];
for (const side of [-1, 1]) {
  for (let x = roadX0 + 4; x <= roadX1 - 4; x += 12) {
    instanceMatrix(roadLineMatrices, x + 3, 0.09, ROAD_Z + side * 4.55, 12, 0.018, 0.2);
  }
}
for (let x = roadX0 + 4; x <= roadX1 - 4; x += 12) {
  instanceMatrix(roadDotMatrices, x + 3, 0.092, ROAD_Z - 0.14, 12, 0.018, 0.14);
  instanceMatrix(roadDotMatrices, x + 3, 0.092, ROAD_Z + 0.18, 12, 0.018, 0.14);
}
instanced(root, unitBox(), materials.line, roadLineMatrices, { cast: false });
instanced(root, unitBox(), materials.yellowLine, roadDotMatrices, { cast: false });
// 车道导向箭头（几何预烘焙：East = +X, West = -X）
if (!geometries.arrowEast) {
  const arrowShape = new THREE.Shape();
  arrowShape.moveTo(-1.65, -0.18);
  arrowShape.lineTo(0.35, -0.18);
  arrowShape.lineTo(0.35, -0.44);
  arrowShape.lineTo(1.3, 0);
  arrowShape.lineTo(0.35, 0.44);
  arrowShape.lineTo(0.35, 0.18);
  arrowShape.lineTo(-1.65, 0.18);
  arrowShape.closePath();
  const shaft = new THREE.ShapeGeometry(arrowShape);
  geometries.arrowEast = shaft.clone().rotateX(-Math.PI / 2);
  geometries.arrowWest = shaft.clone().rotateX(-Math.PI / 2).rotateY(Math.PI);
  shaft.dispose();
}
const arrowEastMatrices = [], arrowWestMatrices = [];
for (let x = roadX0 + 18; x <= roadX1 - 18; x += 34) {
  if (Math.abs(x - 140) < 9) continue; // 斑马线区不画箭头
  instanceMatrix(arrowEastMatrices, x, 0.098, ROAD_Z + 2.5, 1, 1, 1);
  instanceMatrix(arrowWestMatrices, x, 0.098, ROAD_Z - 2.5, 1, 1, 1);
  stats.laneArrows += 2;
}
instanced(root, geometries.arrowEast, materials.line, arrowEastMatrices, { cast: false });
instanced(root, geometries.arrowWest, materials.line, arrowWestMatrices, { cast: false });
// 路缘石与雨水篦子（路缘石是抬边 0.2 m，篦子同材质深色嵌在道路外缘）
const curbMatrices = [], grateMatrices = [];
for (const side of [-1, 1]) {
  for (let x = roadX0 + 3; x <= roadX1 - 3; x += 6) {
    instanceMatrix(curbMatrices, x, 0.16, ROAD_Z + side * 6.25, 5.94, 0.22, 0.34);
    if ((x - roadX0) % 18 < 6) {
      instanceMatrix(grateMatrices, x, 0.105, ROAD_Z + side * 5.76, 0.86, 0.035, 0.44);
    }
  }
}
stats.curbs = curbMatrices.length;
stats.rainGrates = grateMatrices.length;
instanced(root, unitBox(), materials.stoneMid, curbMatrices);
instanced(root, unitBox(), materials.metal, grateMatrices, { cast: false });
// 支路路灯（沿用灯柱实例），标在中央隔离带效果更清爽
for (const side of [-1, 1]) {
  for (let x = roadX0 + 32; x <= roadX1 - 12; x += 46) {
    if (Math.abs(x - 140) < 14) continue;
    addLamp(lampPoles, lampHeads, lampLenses, x, ROAD_Z + side * 8.9, 0.09);
    stats.roadLamps = (stats.roadLamps || 0) + 1;
  }
}
  // 城市支路路树：两侧深绿黑松，跨全部路段，避让斑马线。
  for (const side of [-1, 1]) {
    for (let x = roadX0 + 16; x <= roadX1 - 14; x += 38) {
      if (Math.abs(x - 140) < 17) continue;
      plant(root, 'blackPine', x, ROAD_Z + side * 8.7, {
        rotY: side * 0.3 + x * 0.004, scale: 1.05,
        palette: 0x3c7650, lodFactor: 0.012,
      }, stats);
    }
  }

/* 斑马线 + 无障碍坡道：连接主大道 ↔ 支路；位置 x=140（Opus 与相框之间） */
const crossX = 140;
const roadStripeMatrices = [];
for (let dx = -3.6; dx <= 3.6; dx += 0.66) {
  instanceMatrix(roadStripeMatrices, crossX + dx, 0.12, ROAD_Z, 0.36, 0.028, 9.1);
}
instanced(root, unitBox(), materials.line, roadStripeMatrices, { cast: false });
stats.crosswalks += 1;
const linkLen = ROAD_Z - 9.2 - promenadeNear;
if (linkLen > 6) {
  decal(root, 4.2, linkLen, materials.paving, crossX, 0.074, promenadeNear + linkLen / 2, 2.2, 2.2).name = 'cross-link';
}
for (const side of [-1, 1]) {
  const zEdge = ROAD_Z + side * 6.4;
  const ramp = box(root, 3.4, 0.1, 1.4, materials.paving, crossX, 0.13, zEdge);
  ramp.rotation.x = side * 0.02;
}
/* 支路 → 停车场直连车道（停车场东隅接入） */
const connectLen = ROAD_Z - 5 - (PROM_Z + 21);
if (connectLen > 10) {
  decal(root, 10, connectLen, materials.asphalt, lotX1 + 9, 0.078, PROM_Z + 21 + connectLen / 2, 2.5, 2.5).name = 'lot-connector';
}
/* 2c) 人行道旁的成形花圃（石缘花床 + 一棵树/一丛灌木 + 混色花境） */
const flowerBedSpots = [];
for (let x = promX0 + 76; x <= promX1 - 42; x += 108) {
  if (skipPromX(x)) continue;
  for (const side of [-1, 1]) {
    const style = flowerBedSpots.length % 3;
    const z = PROM_Z + side * (PROM_W / 2 + 2.3);
    const bedW = style === 1 ? 5.6 : 5.2;
    const bedD = style === 1 ? 2.6 : 3.4;
    if (style === 1) {
      // 矩形香草境：裸土 + 四周矮石缘 + 迷迭香 + 淡色花
      decal(root, bedW, bedD, materials.soil, x, 0.083, z, 2, 2).name = 'flowerbed-herb';
      for (const edge of [-1, 1]) {
        box(root, bedW + 0.2, 0.2, 0.16, materials.stoneMid, x, 0.15, z + edge * bedD / 2);
        box(root, 0.16, 0.2, bedD, materials.stoneMid, x + edge * bedW / 2, 0.15, z);
      }
      plant(root, 'rosemary', x - 1.25, z, { rotY: 0.3, scale: 1.3 }, stats);
      plant(root, 'rosemary', x + 1.35, z, { rotY: 1.1, scale: 1.2 }, stats);
      scatterFlowers(flowerMatrices, flowerColors, x - bedW / 2 + 0.5, x + bedW / 2 - 0.5, z - bedD / 2 + 0.4, z + bedD / 2 - 0.4, FLOWER_COLORS.purple, 0.65, 0.9, 0.85);
      stats.herbBeds += 1;
    } else {
      // 椭圆花境：石缘一圈 + 中央木槿/槭树 + 花境
      const rx = style === 0 ? 3.3 : 2.4;
      const rz = style === 0 ? 1.9 : 1.45;
      const ellipse = new THREE.CircleGeometry(1, 40);
      root.userData.disposables.push(ellipse);
      const soilDisc = new THREE.Mesh(ellipse, materials.soil);
      soilDisc.rotation.x = -Math.PI / 2;
      soilDisc.scale.set(rx, rz, 1);
      soilDisc.position.set(x, 0.085, z);
      soilDisc.receiveShadow = true;
      root.add(soilDisc);
      const stoneEdgeMatrices = [];
      for (let k = 0; k < 30; k++) {
        const theta = (k / 30) * Math.PI * 2;
        instanceMatrix(stoneEdgeMatrices, x + Math.cos(theta) * rx, 0.18, z + Math.sin(theta) * rz, 0.5, 0.24, 0.28, theta + Math.PI / 2);
      }
      instanced(root, unitBox(), materials.stoneMid, stoneEdgeMatrices);
      plant(root, style === 0 ? 'hibiscus' : 'lavender', x, z, { rotY: 0.7, scale: style === 0 ? 1.4 : 1.3 }, stats);
      scatterFlowers(flowerMatrices, flowerColors, x - rx * 0.75, x + rx * 0.75, z - rz * 0.6, z + rz * 0.6,
        style === 0 ? FLOWER_COLORS.rose : FLOWER_COLORS.warm, 0.7, 0.9, 0.95);
      if (style === 2) plant(root, 'maple', x - 0.5, z + 0.3, { rotY: 2.4, scale: 0.85 }, stats);
    }
    flowerBedSpots.push({ x, z, side, style });
    stats.flowerBeds += 1;
  }
}

  /* 3) 每栋：台基前方入口广场 + 迎宾大道 + 主题花园 */
  for (const plot of plots) {
    const { id, x: cx } = plot;
    const courtZ0 = plot.frontEdge;
    const courtD = 14;
    const courtW = 34;
    decal(root, courtW, courtD, materials.paving, cx, 0.095, courtZ0 + courtD / 2).name = `court-${id}`;
    // 入口铭牌：石柱 + 牌面（面向 +Z）
    box(root, 2.0, 5.0, 0.44, materials.stoneDark, cx + 12.2, PAVE + 2.5, courtZ0 + 3.2);
    box(root, 2.4, 0.5, 0.9, materials.stoneMid, cx + 12.2, PAVE + 0.25, courtZ0 + 3.2);
    if (!geometries.signPlaque) geometries.signPlaque = new THREE.PlaneGeometry(1.7, 2.6);
    const plaque = new THREE.Mesh(geometries.signPlaque, signMaterial(plot.config));
    plaque.position.set(cx + 12.2, PAVE + 2.75, courtZ0 + 3.2 + 0.235);
    root.add(plaque);
    // 入口花池（石缘 + 花团）
    for (const side of [-1, 1]) {
      box(root, 2.2, 0.55, 2.2, materials.stoneMid, cx + side * 10.5, PAVE + 0.27, courtZ0 + 10);
      scatterFlowers(flowerMatrices, flowerColors, cx + side * 10.5 - 0.8, cx + side * 10.5 + 0.8, courtZ0 + 9.2, courtZ0 + 10.8,
        id === 'frame' ? FLOWER_COLORS.warm : id === 'opus' ? FLOWER_COLORS.purple : id === 'pingan' ? FLOWER_COLORS.whiteRed : FLOWER_COLORS.rose, 0.55, 1, 1.0);
    }
    // 入口警戒柱（court 前沿，留出大道开口）
    for (let dx = -15; dx <= 15; dx += 2.5) {
      if (Math.abs(dx) < 6.8) continue;
      instanceMatrix(bollards, cx + dx, PAVE + 0.475, courtZ0 + courtD - 0.6);
    }
    for (const side of [-1, 1]) addLamp(lampPoles, lampHeads, lampLenses, cx + side * 14.6, courtZ0 + 12.6);

    const a0 = courtZ0 + courtD;
    const a1 = promenadeNear;
    const L = a1 - a0;
    const avenueW = 12;
    const bedIn = avenueW / 2;
    const bedOut = bedIn + 8;
    const bedCenter = bedIn + 4;
    if (L > 24) {
      decal(root, avenueW, L, materials.promenade, cx, 0.085, a0 + L / 2).name = `avenue-${id}`;
      const bedMat = id === 'opus' ? materials.lawnStriped : id === 'khalifa' ? materials.gravel : materials.lawn;
      for (const side of [-1, 1]) {
        decal(root, 8, L, bedMat, cx + side * bedCenter, 0.065, a0 + L / 2, 6, 6).name = `bed-${id}-${side}`;
        box(root, 0.28, 0.18, L, materials.stoneMid, cx + side * (bedIn + 0.1), 0.12, a0 + L / 2);
        box(root, 0.28, 0.18, L, materials.stoneMid, cx + side * (bedOut - 0.1), 0.12, a0 + L / 2);
        stats.beds += 1;
      }
      // 迎宾大道灯柱
      for (const f of [0.34, 0.68]) {
        for (const side of [-1, 1]) addLamp(lampPoles, lampHeads, lampLenses, cx + side * (bedIn + 0.9), a0 + f * L);
      }
      const avenueStyle = {
        opus: { species: 'olive', color: 0xa6be8f, scale: 0.88 },
        frame: { species: 'maple', color: 0xbf5f98, scale: 1.05 },
        pingan: { species: 'ginkgo', color: 0xd8b739, scale: 0.56 },
      }[id];
      if (avenueStyle) {
        // 本段迎宾大道：统一树型（Opus 银绿橄榄、相框玫红槭树、平安金黄银杏），两侧成行。
        const lineStep = Math.max(25, L / 7.2);
        for (const side of [-1, 1]) {
          for (let zTree = a0 + 12; zTree < a1 - 9; zTree += lineStep) {
            plant(root, avenueStyle.species, cx + side * (bedIn + 1.8), zTree, {
              rotY: 0.35 + zTree * 0.017, scale: avenueStyle.scale,
              palette: avenueStyle.color, lodFactor: 0.016,
            }, stats);
          }
        }
      }

      if (id === 'opus') {
        // 现代几何花园：修剪绿篱 + 薰衣草 + 橄榄
        for (const side of [-1, 1]) box(root, 0.5, 0.55, L - 8, materials.hedge, cx + side * (bedIn + 0.5), 0.45, a0 + L / 2);
        plant(root, 'olive', cx - bedCenter, a0 + L * 0.32, { rotY: 0.4 }, stats);
        plant(root, 'olive', cx + bedCenter, a0 + L * 0.62, { rotY: 2.1 }, stats);
        plant(root, 'lavender', cx + bedCenter, a0 + L * 0.2, { rotY: 0.2, scale: 1.15 }, stats);
        plant(root, 'lavender', cx - bedCenter, a0 + L * 0.22, { rotY: 1.1, scale: 1.15 }, stats);
        plant(root, 'lavender', cx - bedCenter, a0 + L * 0.7, { rotY: 2.4, scale: 1.1 }, stats);
        plant(root, 'hibiscus', cx + bedCenter, a0 + L * 0.48, { rotY: 0.5, scale: 1.05 }, stats);
        plant(root, 'lavender', cx + bedCenter, a0 + L * 0.82, { rotY: 0.8, scale: 1.1 }, stats);
        scatterFlowers(flowerMatrices, flowerColors, cx - bedOut + 1.2, cx - bedIn - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.purple, 3.0, 0.5);
        scatterFlowers(flowerMatrices, flowerColors, cx + bedIn + 1.2, cx + bedOut - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.whiteRed, 3.2, 0.4);
      } else if (id === 'frame') {
        // 金色花径：九重葛 + 夹竹桃 + 暖色花带
        plant(root, 'bougainvillea', cx + bedCenter, a0 + L * 0.3, { rotY: 0.9 }, stats);
        plant(root, 'bougainvillea', cx - bedCenter, a0 + L * 0.55, { rotY: 2.2 }, stats);
        plant(root, 'hibiscus', cx + bedCenter, a0 + L * 0.44, { rotY: 0.6, scale: 1.15 }, stats);
        plant(root, 'hibiscus', cx - bedCenter, a0 + L * 0.72, { rotY: 1.9, scale: 1.05 }, stats);
        plant(root, 'oleander', cx + bedCenter, a0 + L * 0.55, { rotY: 0.3 }, stats);
        plant(root, 'oleander', cx - bedCenter, a0 + L * 0.82, { rotY: 1.4 }, stats);
        scatterFlowers(flowerMatrices, flowerColors, cx - bedOut + 1.2, cx - bedIn - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.warm, 2.8, 0.55);
        scatterFlowers(flowerMatrices, flowerColors, cx + bedIn + 1.2, cx + bedOut - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.rose, 3.0, 0.45);
      } else if (id === 'pingan') {
        // 中式园林：银杏 + 黑松 + 景石 + 白/红花
        plant(root, 'ginkgo', cx - bedCenter, a0 + L * 0.4, { rotY: 0.7 }, stats);
        plant(root, 'maple', cx - bedCenter, a0 + L * 0.5, { rotY: 1.2, scale: 0.95 }, stats);
        plant(root, 'ginkgo', cx + bedCenter, a0 + L * 0.68, { rotY: 2.6 }, stats);
        plant(root, 'blackPine', cx - bedCenter, a0 + L * 0.75, { rotY: 0.2 }, stats);
        plant(root, 'blackPine', cx + bedCenter, a0 + L * 0.2, { rotY: 1.8 }, stats);
        for (const f of [0.12, 0.38, 0.84, 0.56]) plant(root, 'rosemary', cx - bedCenter, a0 + L * f, { rotY: f * 3, scale: 1.2 }, stats);
        const rockSpots = [[-bedCenter - 2, 0.36], [-bedCenter + 2.2, 0.5], [bedCenter - 2.4, 0.44], [bedCenter + 2, 0.6], [-bedCenter, 0.6], [bedCenter, 0.3]];
        for (const [dx, f] of rockSpots) {
          const rock = new THREE.Mesh(geometries.rock, materials.rock);
          rock.position.set(cx + dx, 0.06 + 0.28, a0 + f * L);
          rock.scale.set(0.7 + (f % 0.2) * 2, 0.5 + (f % 0.1) * 3, 0.7);
          rock.rotation.y = f * 9;
          rock.castShadow = true;
          rock.receiveShadow = true;
          root.add(rock);
          stats.rocks += 1;
        }
        scatterFlowers(flowerMatrices, flowerColors, cx - bedOut + 1.2, cx - bedIn - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.whiteRed, 3.2, 0.45);
        scatterFlowers(flowerMatrices, flowerColors, cx + bedIn + 1.2, cx + bedOut - 1.2, a0 + 4, a1 - 4, FLOWER_COLORS.whiteRed, 3.4, 0.4);
      } else if (id === 'khalifa') {
        scatterFlowers(flowerMatrices, flowerColors, cx - bedOut + 1.2, cx - bedIn - 1.2, a0 + 2, a1 - 2, FLOWER_COLORS.warm, 2.6, 0.5);
        scatterFlowers(flowerMatrices, flowerColors, cx + bedIn + 1.2, cx + bedOut - 1.2, a0 + 2, a1 - 2, FLOWER_COLORS.warm, 2.6, 0.5);
      }
    }
  }

  /* 4) 哈利法塔：西侧沙漠棕榈园（其迎宾大道很短，主题花园独立成园） + 广场侧砾石花坛 */
  const khalifa = plots.find((p) => p.id === 'khalifa');
  if (khalifa) {
    // 哈利法塔前场：金棕椰枣棕榈形成的完整树列，左右连续展开。
    for (const side of [-1, 1]) {
      for (let offset = 14; offset < khalifa.width / 2 - 8; offset += 24) {
        plant(root, 'datePalm', khalifa.x + side * offset, khalifa.frontEdge + 4, {
          rotY: offset * 0.03 + side * 0.3, scale: 0.95,
          palette: 0xd6b76f, lodFactor: 0.014,
        }, stats);
      }
    }
    const bedX = khalifa.x - khalifa.width / 2 - khalifa.margin - 28;
    const bedW = 46, bedD = 36, bedZ = -2;
    decal(root, bedW, bedD, materials.gravel, bedX, 0.065, bedZ, 4, 4).name = 'garden-khalifa';
    box(root, 0.3, 0.2, bedD, materials.stoneMid, bedX - bedW / 2, 0.12, bedZ);
    box(root, 0.3, 0.2, bedD, materials.stoneMid, bedX + bedW / 2, 0.12, bedZ);
    box(root, bedW, 0.2, 0.3, materials.stoneMid, bedX, 0.12, bedZ - bedD / 2);
    box(root, bedW, 0.2, 0.3, materials.stoneMid, bedX, 0.12, bedZ + bedD / 2);
    stats.beds += 1;
    plant(root, 'datePalm', bedX - 12, bedZ - 8, { rotY: 0.4 }, stats);
    plant(root, 'datePalm', bedX + 9, bedZ + 3, { rotY: 1.3 }, stats);
    plant(root, 'datePalm', bedX - 4, bedZ + 10, { rotY: 2.5 }, stats);
    plant(root, 'bismarck', bedX + 16, bedZ - 10, { rotY: 0.8, scale: 0.95 }, stats);
    plant(root, 'bismarck', bedX - 17, bedZ + 9, { rotY: 2.0, scale: 0.9 }, stats);
    plant(root, 'bougainvillea', bedX - 2, bedZ - 13, { rotY: 0.2 }, stats);
    plant(root, 'bougainvillea', bedX + 15, bedZ + 13, { rotY: 1.7 }, stats);
    plant(root, 'rosemary', bedX + 1, bedZ + 7, { rotY: 0.6, scale: 1.25 }, stats);
    plant(root, 'rosemary', bedX - 9, bedZ - 2, { rotY: 2.1, scale: 1.2 }, stats);
    scatterFlowers(flowerMatrices, flowerColors, bedX - bedW / 2 + 2, bedX + bedW / 2 - 2, bedZ - bedD / 2 + 2, bedZ + bedD / 2 - 2, FLOWER_COLORS.warm, 2.4, 0.55);
    // 入口广场两侧砾石花坛
    const courtZ = khalifa.frontEdge + 7;
    for (const side of [-1, 1]) {
      decal(root, 12, 12, materials.gravel, khalifa.x + side * 24, 0.07, courtZ, 4, 4);
      plant(root, 'bismarck', khalifa.x + side * 24, courtZ + 1, { rotY: side * 1.1, scale: 0.85 }, stats);
      scatterFlowers(flowerMatrices, flowerColors, khalifa.x + side * 24 - 4.5, khalifa.x + side * 24 + 4.5, courtZ - 4.5, courtZ + 4.5, FLOWER_COLORS.rose, 1.5, 0.9);
    }
  }

  /* 5) 停车场：铺装边带 + 沥青 + 88 车位线 + 低模车辆 + 灯柱/绿篱 */
  const lotCX = lot.x0 + lot.width / 2;
  const lotCZ = PROM_Z;
  decal(root, lot.width + 5.2, lot.depth + 5.2, materials.paving, lotCX, 0.075, lotCZ).name = 'parking-apron';
  decal(root, lot.width, lot.depth, materials.asphalt, lotCX, 0.1, lotCZ).name = 'parking-asphalt';
  const lineMatrices = [];
  const rowsZ = [lot.z0 + 2.75, lot.z0 + 8.25, PROM_Z + 12.75, PROM_Z + 18.25]; // A(-18.25) B(-12.75) C(+12.75) D(+18.25)
  for (const rz of rowsZ) {
    for (let i = 0; i <= 22; i++) {
      instanceMatrix(lineMatrices, lot.x0 + i * lot.spacesW, 0.13, rz, 0.12, 0.02, 5.2);
    }
  }
  for (const bz of [lot.z0, lot.z0 + 5.5, lot.z0 + 10, PROM_Z + 10, PROM_Z + 15.5, PROM_Z + 21]) {
    instanceMatrix(lineMatrices, lotCX, 0.13, bz, lot.width, 0.02, 0.12);
  }
  instanced(root, unitBox(), materials.line, lineMatrices, { cast: false });
  // 车辆：7 辆，停在选定车位。优先 Khronos ToyCar（CC0）GLB，缺失时回退低模车。
  const carPlan = [
    ['A', 3, 0xffffff], ['A', 14, 0x2b3238], ['B', 6, 0xa9b0b5],
    ['C', 4, 0x8c2f2c], ['C', 16, 0x27384f], ['D', 8, 0xd9c7a6], ['D', 19, 0x3a3f44],
  ];
  const rowZ = { A: rowsZ[0], B: rowsZ[1], C: rowsZ[2], D: rowsZ[3] };
  if (carTemplate) {
    for (const [row, space, color] of carPlan) {
      const x = lot.x0 + (space + 0.5) * lot.spacesW;
      // 两排车头朝中央通道：A/B 面 +Z，C/D 面 -Z。
      addToyCar(root, x, rowZ[row], color, row === 'A' || row === 'B' ? 0 : Math.PI);
      stats.cars += 1;
    }
    stats.carModel = 'ToyCar';
  } else {
    const carMats = new Map();
    for (const [row, space, color] of carPlan) {
      if (!carMats.has(color)) carMats.set(color, new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.35 }));
      const group = new THREE.Group();
      const body = new THREE.Mesh(geometries.carBody, carMats.get(color));
      body.position.y = 0.78;
      const cabin = new THREE.Mesh(geometries.carCabin, new THREE.MeshStandardMaterial({ color: 0x1c2a33, roughness: 0.2, metalness: 0.4 }));
      cabin.position.set(0, 1.36, -0.2);
      group.add(body, cabin);
      for (const wx of [-0.84, 0.84]) {
        for (const wz of [-1.35, 1.35]) {
          const wheel = new THREE.Mesh(geometries.carWheel, materials.metal);
          wheel.rotation.z = Math.PI / 2;
          wheel.position.set(wx, 0.34, wz);
          group.add(wheel);
        }
      }
      group.position.set(lot.x0 + (space + 0.5) * lot.spacesW, 0.1, rowZ[row]);
      root.add(group);
      stats.cars += 1;
    }
    stats.carModel = 'lowpoly';
  }
  // 停车场灯柱与绿篱边界
  for (const fx of [lot.x0 + 3, lotX1 - 3]) {
    for (const fz of [PROM_Z - 18.5, PROM_Z + 18.5]) addLamp(lampPoles, lampHeads, lampLenses, fx, fz);
  }
  for (const side of [-1, 1]) box(root, lot.width + 4, 0.7, 0.5, materials.hedge, lotCX, 0.38, PROM_Z + side * (lot.depth / 2 + 2.4));
  box(root, 0.5, 0.7, lot.depth + 4, materials.hedge, lotX1 + 2.6, 0.38, PROM_Z);
  plant(root, 'bismarck', lot.x0 + 4, PROM_Z + lot.depth / 2 + 6.5, { rotY: 0.5, scale: 1.1 }, stats);
  plant(root, 'bismarck', lotX1 - 4, PROM_Z - lot.depth / 2 - 6.5, { rotY: 1.9, scale: 1.05 }, stats);

  /* 6) 实例化收尾（灯柱 / 警戒柱 / 花团） */
  instanced(root, geometries.pole, materials.metal, lampPoles);
  instanced(root, geometries.lampHead, materials.metal, lampHeads);
  instanced(root, geometries.lampLens, materials.lampLens, lampLenses, { cast: false, receive: false });
  stats.lamps = lampPoles.length;
  stats.bollards = bollards.length;
  instanced(root, geometries.bollard, materials.stoneDark, bollards);

  if (flowerMatrices.length) {
    const flowers = instanced(root, geometries.flower, materials.petal, flowerMatrices, { cast: false, receive: false });
    flowerColors.forEach((color, index) => flowers.setColorAt(index, color));
    flowers.instanceColor.needsUpdate = true;
    stats.flowerClusters = flowerMatrices.length;
  }

  // 让 setNight 的材质遍历覆盖场地（灯片自发光在夜间自动提亮）。
  root.traverse((object) => {
    if (!object.isMesh || !object.material) return;
    const list = Array.isArray(object.material) ? object.material : [object.material];
    if (!object.userData.materials) object.userData.materials = list;
    if (!object.userData.bareTree && object.castShadow === undefined) object.castShadow = true;
  });
  root.userData.stats = stats;
  layoutInfo = { PROM_Z, promenadeNear, promX0, promX1, plots, lot, lotCZ, lotCX, lotX1, roadX0, roadX1, ROAD_Z: typeof ROAD_Z === 'undefined' ? null : ROAD_Z };
  return stats;
}

/* ---------- 树列配色：每路只用一种树列材质形象（独立 clone 叶材质） ---------- */
const avenueVariantCache = new Map();
function tintedTreeVariant(key, color, lodFactor) {
  const signature = key + ':' + color + ':' + lodFactor;
  if (avenueVariantCache.has(signature)) return avenueVariantCache.get(signature);
  if (!variants || !variants[key] || !treeGen) return variants?.[key]?.low ?? null;
  const low = treeGen.createMeshLOD(variants[key].tree, lodFactor);
  const leaf = low.children[1];
  if (leaf?.isMesh && leaf.material) {
    // 只克隆叶材质重复用于整条路的树列；树皮保留原纹理。
    leaf.material = Array.isArray(leaf.material) ? leaf.material.map((m) => m.clone()) : leaf.material.clone();
    const leaves = Array.isArray(leaf.material) ? leaf.material : [leaf.material];
    for (const material of leaves) {
      material.color.setHex(color);
      material.envMapIntensity = material.envMapIntensity || 0.65;
      material.needsUpdate = true;
    }
  }
  low.traverse((object) => {
    if (object.isMesh) { object.castShadow = true; object.receiveShadow = false; }
  });
  avenueVariantCache.set(signature, low);
  return low;
}

/* ---------- 小构件 ---------- */
function plant(root, key, x, z, options, stats) {
  if (!variants || !variants[key]) return null;
  const clone = options.palette ? tintedTreeVariant(key, options.palette, options.lodFactor ?? 0.03).clone(true) : variants[key].low.clone(true);
  clone.position.set(x, 0.07, z);
  clone.rotation.y = options.rotY || 0;
  if (options.scale) clone.scale.setScalar(options.scale);
  clone.userData.bareTree = true;
  clone.userData.palette = options.palette ?? null;
  clone.userData.species = variants[key].species;
  root.add(clone);
  stats.trees += 1;
  return clone;
}
function addLamp(poles, heads, lenses, x, z, base = 0.09) {
  instanceMatrix(poles, x, base + 2.6, z);
  instanceMatrix(heads, x, base + 5.2, z);
  instanceMatrix(lenses, x, base + 5.08, z);
}
function scatterFlowers(matrices, colors, x0, x1, zLo, zHi, palette, spacing = 3, density = 0.55, scaleMul = 1) {
  const rng = seeded(Math.floor((x0 * 13 + zLo * 7 + palette.length * 101) & 0x7fffffff));
  const span = Math.max(zHi - zLo, 0.2);
  for (let x = x0; x <= x1; x += spacing * (0.7 + rng() * 0.6)) {
    for (let row = 0; row < 2; row++) {
      if (rng() > density) continue;
      const z = row === 0 ? zLo + span * (0.08 + rng() * 0.3) : zLo + span * (0.62 + rng() * 0.3);
      const color = new THREE.Color(palette[Math.floor(rng() * palette.length)]);
      const size = (0.55 + rng() * 0.55) * scaleMul;
      instanceMatrix(matrices, x + (rng() - 0.5) * spacing * 0.5, 0.4 + 0.3 * size, z, size, size * 0.8, size);
      colors.push(color);
    }
  }
}
