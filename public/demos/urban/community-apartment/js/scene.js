import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const VIEWS = ['overview', 'plan', 'living', 'master', 'kitchen', 'bathrooms'];

function geometryStats(mesh) {
  return (mesh.geometry.index?.count || mesh.geometry.attributes.position.count) / 3 * (mesh.isInstancedMesh ? mesh.count : 1);
}

// Static geometry is flattened once by material/attribute shape. Palette references stay intact.
export function inspectAndMerge(source, excludedNames = new Set(), interactiveRoot = null) {
  source.updateMatrixWorld(true);
  const model = new THREE.Group();
  model.name = 'Community apartment / source GLB';
  const buckets = new Map();
  const stats = { sourceMeshCount: 0, interactiveMeshCount: 0, interactiveTriangles: 0, triangles: 0, mergeFallback: [], sourceMaterials: 0 };
  const materials = new Set();
  interactiveRoot?.traverse(object => {
    if (!object.isMesh) return;
    stats.sourceMeshCount++;
    stats.interactiveMeshCount++;
    stats.interactiveTriangles += geometryStats(object);
    stats.triangles += geometryStats(object);
    if (!Array.isArray(object.material)) materials.add(object.material);
  });
  source.traverse(object => {
    if (!object.isMesh) return;
    stats.sourceMeshCount++;
    stats.triangles += geometryStats(object);
    if (excludedNames.has(object.name)) {
      stats.interactiveMeshCount++;
      return;
    }
    if (Array.isArray(object.material)) {
      stats.mergeFallback.push(object.name);
      model.add(object.clone(true));
      return;
    }
    const material = object.material;
    materials.add(material);
    const attributes = Object.keys(object.geometry.attributes).sort().join(',');
    const key = `${material.uuid}:${attributes}:${Boolean(object.geometry.index)}`;
    if (!buckets.has(key)) buckets.set(key, { material, geometries: [] });
    const count = object.isInstancedMesh ? object.count : 1;
    for (let i = 0; i < count; i++) {
      const geometry = object.geometry.clone();
      if (object.isInstancedMesh) {
        const instanceMatrix = new THREE.Matrix4();
        object.getMatrixAt(i, instanceMatrix);
        geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(object.matrixWorld, instanceMatrix));
      } else geometry.applyMatrix4(object.matrixWorld);
      buckets.get(key).geometries.push(geometry);
    }
  });
  for (const { material, geometries } of buckets.values()) {
    const geometry = geometries.length === 1 ? geometries[0] : mergeGeometries(geometries, false);
    if (!geometry) {
      stats.mergeFallback.push(material.name);
      for (const original of geometries) {
        const mesh = new THREE.Mesh(original, material);
        mesh.castShadow = !material.transmission;
        mesh.receiveShadow = true;
        model.add(mesh);
      }
    } else {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.name = `Merged / ${material.name}`;
      mesh.castShadow = !material.transmission;
      mesh.receiveShadow = true;
      model.add(mesh);
    }
  }
  stats.triangles = Math.round(stats.triangles);
  stats.sourceMaterials = materials.size;
  stats.mergedMeshCount = model.children.filter(object => object.isMesh).length;
  const bounds = new THREE.Box3().setFromObject(model);
  const extent = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());
  stats.materials = new Set([...materials, ...model.children.flatMap(object => object.material ? (Array.isArray(object.material) ? object.material : [object.material]) : [])]).size;
  stats.bounds = { min: bounds.min.toArray(), max: bounds.max.toArray() };
  stats.width = extent.x;
  stats.height = extent.y;
  stats.depth = extent.z;
  stats.renderTriangles = 0;
  const positionsFinite = [];
  const inspectPositions = object => {
    if (!object.isMesh) return;
    const count = object.geometry.index?.count || object.geometry.attributes.position.count;
    stats.renderTriangles += count / 3;
    if (!Array.from(object.geometry.attributes.position.array).every(Number.isFinite)) positionsFinite.push(object.name);
  };
  model.traverse(inspectPositions);
  interactiveRoot?.traverse(inspectPositions);
  stats.interactiveTriangles = Math.round(stats.interactiveTriangles);
  stats.renderTriangles = Math.round(stats.renderTriangles);
  if (positionsFinite.length || !stats.sourceMeshCount || !extent.toArray().every(Number.isFinite)) throw new Error(`Invalid apartment model coordinates: ${positionsFinite.join(',')}`);
  if (stats.width < 8 || stats.height < 1 || stats.depth < 8) throw new Error(`Unexpected apartment bounds: ${extent.toArray().join(',')}`);
  model.userData.engineering = { reference: '01.png / user supplied', bedrooms: 3, sleepingUnits: 4, sharedSleepingArea: true, wetRooms: 2, diningSettings: 6, units: 'metres', measuredDrawing: false };
  model.userData.center = center.toArray();
  return { model, stats };
}

export async function createApartmentScene(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  if (!renderer.capabilities.isWebGL2) throw new Error('WebGL 2 is unavailable');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.10;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  container.prepend(renderer.domElement);
  renderer.domElement.tabIndex = 0;
  renderer.domElement.setAttribute('aria-label', '3D furnished apartment; drag to orbit and scroll to zoom');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xE8E5DE);
  const camera = new THREE.PerspectiveCamera(38, 1, .05, 220);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .075;
  controls.minDistance = 1.3;
  controls.maxDistance = 65;
  controls.maxPolarAngle = Math.PI * .49;
  controls.autoRotateSpeed = .55;

  const hemisphere = new THREE.HemisphereLight(0xFFF4E6, 0x64675D, 1);
  const sunlight = new THREE.DirectionalLight(0xFFF0D7, 3);
  sunlight.position.set(-7, 16, 10);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  Object.assign(sunlight.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 45 });
  sunlight.shadow.bias = -0.00015;
  sunlight.shadow.normalBias = .018;
  sunlight.shadow.camera.updateProjectionMatrix();
  const fill = new THREE.DirectionalLight(0xDBE7EF, 1.0);
  fill.position.set(8, 10, -7);
  const lampLight = new THREE.PointLight(0xFFD19A, 2.0, 11, 2);
  lampLight.position.set(.1, 2.7, -.7);
  scene.add(hemisphere, sunlight, fill, lampLight);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .06).texture;
  scene.environmentIntensity = .65;
  pmrem.dispose();
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.MeshStandardMaterial({ color: 0xE3DFD7, roughness: .98 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -.176;
  ground.receiveShadow = true;
  scene.add(ground);

  const state = { view: 'overview', night: false, rotate: false, pauseFrames: false, scheme: 'sage-oak', frames: 0 };
  let profile = { hemisphereIntensity: 1, sunIntensity: 3, environmentIntensity: .65, exposure: 1.10 };
  let transition = null;
  let interactive = null;
  let lastTick = 0;
  let widthScale = 1;
  let depthScale = 1;
  let height = 2.1;

  function applyModelBounds(stats) {
    widthScale = stats.width / 12.2;
    depthScale = stats.depth / 11.65;
    height = stats.height;
    stats.mergeFallback = [...stats.mergeFallback];
    return stats;
  }

  const targets = {
    overview: () => [new THREE.Vector3(0, height * .16, -.24 * depthScale), new THREE.Vector3(13.5 * widthScale, 17.8, 17 * depthScale)],
    plan: () => [new THREE.Vector3(0, height * .18, .2), new THREE.Vector3(0, 30, .200001)],
    living: () => [new THREE.Vector3(.10, .58, .70), new THREE.Vector3(5.4 * widthScale, 7.4, 8.0 * depthScale)],
    master: () => [new THREE.Vector3(-3.70 * widthScale, .60, 1.35 * depthScale), new THREE.Vector3(-.5 * widthScale, 7.4, 7.5 * depthScale)],
    kitchen: () => [new THREE.Vector3(1.75 * widthScale, .55, -3.20 * depthScale), new THREE.Vector3(7.0 * widthScale, 7.5, .5 * depthScale)],
    bathrooms: () => [new THREE.Vector3(-.90 * widthScale, .35, -1.90 * depthScale), new THREE.Vector3(-11.0 * widthScale, 16, -16 * depthScale)],
  };

  function render() {
    renderer.render(scene, camera);
    state.frames++;
    return state.frames;
  }

  function setView(id, instant = false) {
    if (!targets[id]) return false;
    const [target, position] = targets[id]();
    state.view = id;
    if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition = null;
      controls.target.copy(target);
      camera.position.copy(position);
      camera.lookAt(target);
      controls.update();
      render();
    } else {
      transition = { started: performance.now(), fromTarget: controls.target.clone(), fromPosition: camera.position.clone(), target, position };
    }
    return true;
  }

  controls.addEventListener('start', () => { transition = null; });

  function setNight(night) {
    state.night = Boolean(night);
    hemisphere.intensity = state.night ? .32 : profile.hemisphereIntensity;
    sunlight.intensity = state.night ? .42 : profile.sunIntensity;
    fill.intensity = state.night ? .35 : 1.0;
    lampLight.intensity = state.night ? 45 : 2;
    scene.environmentIntensity = state.night ? .33 : profile.environmentIntensity;
    renderer.toneMappingExposure = state.night ? .98 : profile.exposure;
    scene.background.set(state.night ? 0x222B35 : 0xE8E5DE);
    ground.material.color.set(state.night ? 0x374049 : 0xE3DFD7);
    applyWarmGlow(false);
    render();
  }

  function setLighting(scheme) {
    profile = { ...profile, ...scheme.lighting };
    setNight(state.night);
  }

  function applyWarmGlow(night) {
    scene.traverse(object => {
      if (!object.isMesh || !object.material) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (material.name === 'Warm opal light') material.emissiveIntensity = night ? 2.1 : .7;
        if (material.transmission > 0) material.envMapIntensity = night ? .58 : 1.0;
      }
    });
  }

  function setRotate(rotate) {
    state.rotate = Boolean(rotate);
    controls.autoRotate = state.rotate;
    render();
  }

  function applyCameraValues(target, position) {
    controls.target.copy(target);
    camera.position.copy(position);
    camera.lookAt(target);
    controls.update();
    render();
  }

  function tick(now) {
    requestAnimationFrame(tick);
    const deltaMs = lastTick ? Math.min(64, Math.max(0, now - lastTick)) : 0;
    lastTick = now;
    if (document.hidden || state.pauseFrames) return;
    if (transition) {
      const elapsed = Math.min(1, (now - transition.started) / 720);
      const t = 1 - Math.pow(1 - elapsed, 3);
      camera.position.lerpVectors(transition.fromPosition, transition.position, t);
      controls.target.lerpVectors(transition.fromTarget, transition.target, t);
      if (elapsed >= 1) transition = null;
      camera.lookAt(controls.target);
      controls.update();
      render();
    } else if (controls.update() || controls.autoRotate) render();
    if (interactive?.update(now, deltaMs)) render();
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    render();
  }

  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(container);
  window.addEventListener('resize', resize, { passive: true });
  resize();
  requestAnimationFrame(tick);

  return {
    scene, camera, renderer, controls, state,
    setView, setNight, setLighting, setRotate, applyModelBounds, applyCameraValues, resize, render,
    pause(value = true) { state.pauseFrames = value; },
    setInteractivity(controller) { interactive = controller; },
    cancelCameraTransition() { transition = null; return true; },
    clockNow() { return performance.now(); },
    capture() { render(); return renderer.domElement.toDataURL('image/png'); },
    getTransitionPending: () => Boolean(transition),
  };
}
