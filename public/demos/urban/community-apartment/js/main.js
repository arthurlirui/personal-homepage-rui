import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { createApartmentScene, inspectAndMerge, VIEWS } from './scene.js';
import { createThemeStore, loadSchemes, schemeMap } from './themes.js';
import { createInteractions } from './interactions.js';
import { createAudio } from './audio.js';

const $ = id => document.getElementById(id);
const COPY = {
  en: {
    studio: 'HOME ATELIER / INTERIOR DESIGN', appTitle: 'Apartment Atelier', local: 'LOCAL MODEL', reference: 'Reference ↗',
    preparing: 'MODEL PREVIEW', modelLabel: 'ONE HOME · FOUR MOODS', choose: 'Choose your atmosphere.',
    schemeIntro: 'Four lived-in palettes. The same lovingly detailed apartment.', theBrief: 'THE DECOR BRIEF',
    sameHome: 'Same rooms and furniture. Wall paint, timber, cabinetry and linen are updated in the actual 3D model.',
    lighting: 'Atmosphere', daylight: 'Daylight', night: 'Warm evening', rotate: 'Auto orbit',
    takeHome: 'Take a closer look', snapshot: 'Save this frame', reset: 'Reset view', editable: 'Editable Blender source', webModel: 'The model used here', complete: 'Full project and all palettes',
    scope: 'A proportioned home based on the supplied white-model reference, not a measured construction drawing. Models and materials are fully local.',
    controlsHelp: 'Orbit / zoom · 1–5 views · N lighting · R orbit · G reference · M furniture editor / orbit',
    loading: 'Preparing every room — furniture, grain, glazing and a place to call home.', errorTitle: 'The preview could not load', reload: 'Try again',
    referenceTitle: 'The original white-model layout.', referenceNote: 'User-supplied reference 01.png. Its three bedrooms, two bathrooms and balcony relationships are retained. Dimensions are design assumptions, not construction measurements.',
    unsupported: 'Check the browser console and local files. Reload after all local model assets are ready.',
    chosen: id => `${id} is now applied to walls, timber, cabinetry and linen.`, saved: 'The current camera has been saved as a PNG.',
    dialogClosed: 'Reference closed', stillLoading: 'The apartment model is still loading.', notReady: 'The model is not ready yet.',
    blend: 'Editable Blender: all collections, furniture and packed textures.', web: 'The exact local GLB displayed in this preview.', zip: 'Complete project, assets, scripts and palettes.',
    viewNames: ['Overview', 'Floor plan', 'Living room', 'Main bedroom', 'Kitchen & dining', 'Wet rooms'],
    roomCount: '3 BEDROOMS · 2 BATHROOMS', ready: 'READY / LOCAL GLB', zhButton: '中文', langButton: '切换至中文',
    furnitureWorkspace: 'Furniture workspace', chooseFurniture: 'Furniture', chooseDoor: 'Door', toggleDoor: 'Open / close door', restoreLayout: 'Restore layout',
  },
  zh: {
    studio: 'HOME ATELIER / 室内设计工作室', appTitle: '公寓装修工作室', local: '本地实体模型', reference: '原始户型 ↗',
    preparing: '户型预览', modelLabel: '一套户型 · 四种生活氛围', choose: '选择你的生活氛围。',
    schemeIntro: '四种完整的装修配色。同一套细致呈现的温馨住宅。', theBrief: '本次装修方案',
    sameHome: '房间与家具不变，真实三维模型里的墙漆、木地板、柜体与织物同步换装。玻璃、纹理与装饰细节分别保留。',
    lighting: '氛围与光照', daylight: '柔和日光', night: '暖光夜景', rotate: '自动环绕',
    takeHome: '近距离看看', snapshot: '保存此刻 PNG', reset: '复位视角', editable: '下载可编辑 Blender 源模型', webModel: '网页同款 GLB 模型', complete: '完整项目与全部方案',
    scope: '按用户提供的白膜参考图搭建的比例化展示户型，非实测施工图。所有模型和材质资源均在本地。',
    controlsHelp: '拖动环绕 / 滚轮缩放 · 1–5 机位 · N 日夜 · R 环绕 · G 原图 · M 家具编辑 / 返回观察',
    loading: '正在准备家具、材质、灯光和每一间房……', errorTitle: '展示未能完成', reload: '重新加载',
    referenceTitle: '原始白膜户型图', referenceNote: '用户提供的 01.png。保留三间卧室、两处卫浴和前后阳台关系；未提供实测尺寸，比例及细部属于设计假定。',
    unsupported: '请检查模型和资源是否完整，再重新加载页面。',
    chosen: id => `${id} 已应用到实际墙漆、木色、柜体与织物。`, saved: '当前视角已保存为 PNG。',
    dialogClosed: '已关闭原始参考图', stillLoading: '模型仍在准备中。', notReady: '模型尚未就绪。',
    blend: '可编辑 Blender：完整集合、家具和打包材质。', web: '与当前网页展示使用同一份 GLB 文件。', zip: '完整项目、网页、脚本、材质和四套装修方案。',
    viewNames: ['全屋总览', '俯视布局', '客餐厅', '主卧', '厨房与餐桌', '卫浴空间'],
    roomCount: '三间卧室 · 两处卫浴', ready: '已就绪 / 本地 GLB', zhButton: 'English', langButton: '切换至英语',
    furnitureWorkspace: '家具布置与门扇', chooseFurniture: '家具与物件', chooseDoor: '门扇', toggleDoor: '开合所选门扇', restoreLayout: '恢复家具布局',
  },
};
const VIEW_IDS = VIEWS.slice(0, 5);
let language = 'en';
let data, map, studio, model, store, current, interactions, audio;
let styleReports = {};
let referenceOpen = false;
let toastTimer;
const app = {
  loaded: false,
  getState: () => ({ ...studio?.state, scheme: current?.id, language, ready: app.loaded, referenceOpen, editing: interactions?.enabled ?? false }),
  getInteractionsState: () => interactions?.getState() ?? null,
  getAudioState: () => audio?.getState() ?? { state: 'not-started', muted: false },
  getStats: () => ({ ...studio?.modelStats }),
  getStyleReports: () => structuredClone(styleReports),
};
window.__apartment = app;
window.__ready = false;

function readLocale() {
  const query = new URLSearchParams(location.search).get('lang');
  if (['en', 'zh'].includes(query)) return query;
  try { return localStorage.getItem('portal-lang') === 'zh' ? 'zh' : 'en'; }
  catch { return 'en'; }
}
function translate() {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const value = COPY[language][el.dataset.i18n];
    if (typeof value === 'string') el.textContent = value;
  }
  $('langButton').textContent = COPY[language].zhButton;
  $('langButton').setAttribute('aria-label', COPY[language].langButton);
  $('roomCount').textContent = COPY[language].roomCount;
  $('schemeDescription').textContent = current?.[language].description || COPY[language].schemeIntro;
  document.title = language === 'zh' ? '公寓装修工作室 · 四套全屋配色' : 'Apartment Atelier · Four interior schemes';
}
function toast(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2500);
}
function buildCards() {
  $('schemeCards').replaceChildren();
  data.schemes.forEach((scheme, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'scheme-card';
    card.dataset.scheme = scheme.id;
    card.setAttribute('aria-pressed', String(scheme.id === current.id));
    card.setAttribute('aria-label', `${language === 'zh' ? '选择装修方案' : 'Choose scheme'}: ${scheme[language].name}`);
    const order = document.createElement('span');
    order.className = 'scheme-order';
    order.textContent = String(index + 1).padStart(2, '0');
    const copy = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = scheme[language].name;
    const tagline = document.createElement('span');
    tagline.className = 'tagline';
    tagline.textContent = scheme[language].tagline;
    const swatches = document.createElement('span');
    swatches.className = 'swatches';
    swatches.setAttribute('aria-hidden', 'true');
    for (const color of scheme.swatches) {
      const dot = document.createElement('i');
      dot.style.background = color;
      swatches.append(dot);
    }
    copy.append(strong, tagline);
    card.append(order, copy, swatches);
    card.addEventListener('click', () => app.setScheme(scheme.id));
    $('schemeCards').append(card);
  });
  $('schemeIndex').textContent = `${data.schemes.indexOf(current) + 1} / ${data.schemes.length}`;
}
function updateControls() {
  document.body.dataset.scheme = current.id;
  document.body.classList.toggle('night', studio.state.night);
  document.documentElement.style.setProperty('--accent', current.accent);
  document.documentElement.style.setProperty('--surface', current.surface);
  $('schemeCaption').textContent = current[language].name;
  $('schemeDescription').textContent = current[language].description;
  $('schemeIndex').textContent = `${data.schemes.indexOf(current) + 1} / ${data.schemes.length}`;
  for (const button of document.querySelectorAll('button[data-scheme]')) button.setAttribute('aria-pressed', String(button.dataset.scheme === current.id));
  for (const button of document.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed', String(button.dataset.view === app.view));
  $('dayButton').setAttribute('aria-pressed', String(!studio.state.night));
  $('nightButton').setAttribute('aria-pressed', String(studio.state.night));
  $('rotateButton').setAttribute('aria-pressed', String(studio.state.rotate));
}

Object.defineProperties(app, {
  state: { get: () => studio.state },
  scene: { get: () => studio.scene },
  model: { get: () => model },
  renderer: { get: () => studio.renderer },
  camera: { get: () => studio.camera },
  controls: { get: () => studio.controls },
  stats: { get: () => studio.modelStats },
  materials: { get: () => store.records.size },
  records: { get: () => [...store.records.values()] },
  view: { get: () => studio.state.view },
  scheme: { get: () => current.id },
  schemes: { get: () => data.schemes },
});

app.setScheme = id => {
  if (!map?.has(id)) throw new Error(`未知装修方案 / Unknown scheme: ${id}`);
  current = map.get(id);
  styleReports[id] = store.apply(current);
  studio.state.scheme = id;
  studio.setLighting(current);
  buildCards();
  updateControls();
  return styleReports[id];
};
app.setView = (id, instant = false) => {
  const result = studio.setView(id, instant);
  updateControls();
  return result;
};
app.setNight = value => {
  studio.setNight(value);
  updateControls();
};
app.setRotate = value => {
  studio.setRotate(value);
  updateControls();
};
app.setLanguage = value => {
  language = value === 'zh' ? 'zh' : 'en';
  try { localStorage.setItem('portal-lang', language); } catch {}
  translate();
  $('viewPresets').replaceChildren();
  buildViewButtons();
  if (current) {
    buildCards();
    updateControls();
  }
  syncInteractionUI();
};
app.exportFrame = () => {
  if (!app.loaded) throw new Error(COPY[language].notReady);
  const anchor = document.createElement('a');
  anchor.href = studio.capture();
  anchor.download = `apartment-${current.id}-${studio.state.view}-${studio.state.night ? 'evening' : 'daylight'}.png`;
  anchor.click();
  toast(COPY[language].saved);
};
app.capture = () => studio.capture();
app.pause = value => studio.pause(value);
app.resize = () => studio.resize();
app.setCamera = (position, target) => studio.applyCameraValues(new THREE.Vector3(...position), new THREE.Vector3(...target));
app.openReference = () => {
  if (!app.loaded) return;
  $('referenceDialog').showModal();
  referenceOpen = true;
};
app.closeReference = () => {
  if ($('referenceDialog').open) $('referenceDialog').close();
};
app.materialColor = name => store.colorOf(name);
function buildViewButtons() {
  VIEW_IDS.forEach((id, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.view = id;
    button.setAttribute('aria-pressed', String(studio.view === id));
    const number = document.createElement('span');
    number.textContent = String(index + 1);
    const label = document.createElement('span');
    label.className = 'view-label';
    const shortLabels = { en: ['Home', 'Plan', 'Living', 'Bedroom', 'Kitchen'], zh: ['全屋', '俯视', '客厅', '主卧', '厨房'] };
    label.dataset.short = shortLabels[language][index];
    label.textContent = COPY[language].viewNames[index];
    button.setAttribute('aria-label', `${index + 1} / ${COPY[language].viewNames[index]}`);
    button.title = COPY[language].viewNames[index];
    button.append(number, label);
    button.addEventListener('click', () => app.setView(id));
    $('viewPresets').append(button);
  });
}
function fillInteractionOptions() {
  if (!interactions) return;
  for (const actor of interactions.actors) {
    if (!optionById('object', actor.id)) {
      const option = document.createElement('option');
      option.dataset.actor = actor.id;
      $('objectSelect').append(option);
    }
    const option = optionById('object', actor.id);
    option.value = actor.id;
    option.textContent = actor[language];
  }
  for (const door of interactions.doors) {
    if (!optionById('door', door.id)) {
      const option = document.createElement('option');
      option.dataset.door = door.id;
      $('doorSelect').append(option);
    }
    const option = optionById('door', door.id);
    option.value = door.id;
    option.textContent = door[language];
  }
  if (!$('objectSelect').value && interactions.actors.length) $('objectSelect').value = 'coffee-table';
  if (!$('doorSelect').value && interactions.doors.length) $('doorSelect').value = 'master-door';
}

function optionById(kind, id) {
  return [...$(kind === 'object' ? 'objectSelect' : 'doorSelect').options].find(option => option.dataset[kind === 'object' ? 'actor' : 'door'] === id);
}

function syncInteractionUI() {
  if (!interactions) return;
  const editing = interactions.enabled;
  document.body.dataset.editing = editing ? 'furniture' : 'view';
  $('arrangeBody').hidden = !editing;
  $('editorHint').hidden = !editing;
  $('sceneStatus').textContent = editing ? (language === 'zh' ? '家具编辑模式' : 'FURNITURE WORKSPACE') : COPY[language].ready;
  $('arrangeButton').setAttribute('aria-pressed', String(editing));
  $('arrangeButton').textContent = language === 'zh' ? (editing ? '返回仅观察' : '家具编辑') : (editing ? 'Return to orbit' : 'Edit furniture');
  $('editorHint').textContent = language === 'zh' ? '家具编辑：沿地面拖动家具，或点击门扇开合；M 切换查看模式。' : 'Furniture editing: drag pieces along the floor or click a door leaf. M returns to orbit.';
  const sound = audio.getState();
  $('soundToggle').setAttribute('aria-pressed', String(!sound.muted));
  $('soundToggle').dataset.state = sound.state;
  $('soundToggle').textContent = language === 'zh'
    ? sound.muted ? '开启音效' : sound.state === 'running' ? '音效已启用' : '启用音效'
    : sound.muted ? 'Enable sound' : sound.state === 'running' ? 'Sound on' : 'Enable sound';
  $('selectionInfo').textContent = language === 'zh'
    ? '沿地面拖动选中的物件；物件会受房间范围和墙体限制。也可点门扇或选择门扇开合。'
    : 'Drag a chosen group along the floor, within its room and against its walls. Click a door leaf or use the door selector to open and close.';
  fillInteractionOptions();
}

app.setArrange = value => {
  const next = interactions?.setEnabled(value);
  syncInteractionUI();
  return next;
};
app.selectObject = id => interactions.selectObject(id);
app.toggleDoor = id => interactions.toggleDoor(id);
app.resetLayout = () => { interactions.reset(); syncInteractionUI(); };
app.getInteractionTarget = id => {
  const point = interactions.targetPointFor(id);
  const bounds = app.renderer.domElement.getBoundingClientRect();
  return { x: bounds.left + (point[0] + 1) / 2 * bounds.width, y: bounds.top + (1 - point[1]) / 2 * bounds.height };
};
app.getInteractionState = () => interactions.getState();
app.getInteractionEvents = () => structuredClone(interactionEvents);
app.getAudioState = () => audio.getState();
app.tryMove = (id, point) => interactions.validateMove(id, point);
app.getActorMatrix = id => interactions.getActor(id)?.root.matrixWorld.toArray();

let blockedToastAt = 0;
let lastMovePoint = null;
const interactionEvents = [];
const soundPoint = point => new THREE.Vector3(...point);
function onInteractionMessage(type, detail) {
  interactionEvents.push({ type, ...detail });
  if (interactionEvents.length > 64) interactionEvents.shift();
  if (type === 'furniture-moved') {
    const current = soundPoint(detail.point);
    const delta = lastMovePoint ? lastMovePoint.distanceTo(current) * 8 : .18;
    audio.dragVelocity(delta);
    lastMovePoint = current;
  } else if (type === 'movement-blocked') {
    audio.stopDrag();
    lastMovePoint = null;
    if (performance.now() - blockedToastAt > 1400) {
      toast(language === 'zh' ? '已限制在房间边界内，避免穿过墙体。' : 'Movement is limited to the room and its walls. The camera is unchanged.');
      blockedToastAt = performance.now();
    }
  } else if (type === 'editor-mode' && detail.enabled) {
    void audio.unlock().then(() => syncInteractionUI());
  } else if (type === 'furniture-placed') {
    audio.stopDrag();
  }
  syncInteractionUI();
}

function wireControls() {
  $('dayButton').addEventListener('click', () => app.setNight(false));
  $('nightButton').addEventListener('click', () => app.setNight(true));
  $('rotateButton').addEventListener('click', () => app.setRotate(!studio.state.rotate));
  $('resetButton').addEventListener('click', () => app.setView('overview'));
  $('snapshotButton').addEventListener('click', app.exportFrame);
  $('referenceButton').addEventListener('click', app.openReference);
  $('closeReference').addEventListener('click', app.closeReference);
  $('referenceDialog').addEventListener('close', () => { referenceOpen = false; });
  $('referenceDialog').addEventListener('cancel', () => { referenceOpen = false; });
  $('langButton').addEventListener('click', () => app.setLanguage(language === 'zh' ? 'en' : 'zh'));
  $('reloadButton').addEventListener('click', () => location.reload());
  $('arrangeButton').addEventListener('click', () => app.setArrange(!interactions.enabled));
  $('soundToggle').addEventListener('click', () => {
    audio.setMuted(!audio.getState().muted);
    syncInteractionUI();
  });
  $('objectSelect').addEventListener('change', () => {
    interactions.selectObject($('objectSelect').value);
    syncInteractionUI();
  });
  $('doorSelect').addEventListener('change', () => {
    interactions.selectObject($('doorSelect').value);
    syncInteractionUI();
  });
  $('doorToggle').addEventListener('click', () => {
    app.toggleDoor($('doorSelect').value);
    syncInteractionUI();
  });
  $('resetLayout').addEventListener('click', () => {
    app.resetLayout();
    toast(language === 'zh' ? '已恢复初始家具布局；装修风格保留。' : 'Original furniture layout restored. Your palette is preserved.');
  });
  $('blendDownload').addEventListener('click', () => toast(COPY[language].blend));
  $('glbDownload').addEventListener('click', () => toast(COPY[language].web));
  $('zipDownload').addEventListener('click', () => toast(COPY[language].zip));
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    const key = event.key.toLowerCase();
    if (/^[1-5]$/.test(key)) {
      event.preventDefault();
      app.setView(VIEW_IDS[Number(key) - 1]);
    } else if (key === 'n') app.setNight(!studio.state.night);
    else if (key === 'r') app.setRotate(!studio.state.rotate);
    else if (key === 'g') referenceOpen ? app.closeReference() : app.openReference();
    else if (key === 'm' && app.loaded) app.setArrange(!interactions.enabled);
    else if (key === '0') app.setView('overview');
    else if (key === 'escape' && referenceOpen) app.closeReference();
  });
  window.addEventListener('pagehide', () => { interactions?.dispose(); }, { once:true });
  // Storage is shared with the bilingual portal; rebasing here keeps existing iframes in sync.
  setInterval(() => {
    const locale = readLocale();
    if (locale !== language) app.setLanguage(locale);
  }, 1500);
}

async function start() {
  language = readLocale();
  translate();
  $('loadDetail').textContent = COPY[language].loading;
  try {
    const [paletteResult, interactionSpecResponse] = await Promise.all([
      loadSchemes(),
      fetch('./data/interactions.json', { cache: 'no-store' }),
    ]);
    data = paletteResult.data;
    if (!interactionSpecResponse.ok) throw new Error(`交互规格无法读取 / Interaction spec: ${interactionSpecResponse.status}`);
    const interactionSpec = await interactionSpecResponse.json();
    audio = createAudio();
    map = schemeMap(data);
    current = map.get(data.defaultScheme);
    studio = await createApartmentScene($('viewport'));
    wireControls();
    $('viewPresets').replaceChildren();
    const asset = await new GLTFLoader().loadAsync(data.model, event => {
      if (event.lengthComputable) {
        $('loadProgress').max = event.total;
        $('loadProgress').value = event.loaded;
      }
      $('loadDetail').textContent = `${COPY[language].loading} ${(event.loaded / 1024 / 1024).toFixed(1)} MiB`;
    });
    if (!asset.scene.children.length) throw new Error('GLB scene is empty');
    interactions = createInteractions({
      source: asset.scene,
      spec: interactionSpec,
      camera: studio.camera,
      controls: studio.controls,
      renderer: studio.renderer,
      studio,
      audio,
      onMessage: onInteractionMessage,
    });
    if (interactions.actors.length !== interactionSpec.movableItems.length + interactionSpec.chairTemplates.length
      || interactions.doors.length !== interactionSpec.doors.length) {
      throw new Error('交互部件不完整 / Incomplete interactive furniture geometry');
    }
    studio.setInteractivity(interactions);
    const inspected = inspectAndMerge(asset.scene, interactions.excluded, interactions.root);
    model = inspected.model;
    model.add(interactions.root);
    studio.modelStats = inspected.stats;
    studio.scene.add(model);
    studio.applyModelBounds(inspected.stats);
    store = createThemeStore(model, data);
    app.setScheme(data.defaultScheme);
    app.setView('overview', true);
    app.setNight(false);
    studio.render();
    $('viewPresets').replaceChildren();
    buildViewButtons();
    for (const id of ['dayButton', 'nightButton', 'rotateButton', 'snapshotButton', 'resetButton', 'referenceButton', 'arrangeButton', 'soundToggle', 'doorToggle', 'resetLayout']) $(id).disabled = false;
    interactions.setEnabled(false);
    syncInteractionUI();
    $('sceneStatus').textContent = COPY[language].ready;
    $('loadProgress').max = 100;
    $('loadProgress').value = 100;
    $('loading').hidden = true;
    app.loaded = true;
    window.__ready = true;
    app.setLanguage(language);
  } catch (error) {
    console.error('Apartment failed to load:', error);
    window.__apartmentError = String(error.stack || error);
    if (studio) studio.pause(true);
    $('loading').hidden = true;
    $('renderError').textContent = `${COPY[language].unsupported}\n${error.message}`;
    $('unsupported').hidden = false;
    window.__ready = false;
  }
}

start();
