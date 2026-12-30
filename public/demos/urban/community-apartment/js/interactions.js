import * as THREE from 'three';

const normalizeName = name => THREE.PropertyBinding.sanitizeNodeName(name || '');
const rad = degrees => THREE.MathUtils.degToRad(degrees);
const ease = value => value * value * (3 - 2 * value);
const boxOf = object => new THREE.Box3().setFromObject(object);

function sourceParts(source, spec) {
  source.updateMatrixWorld(true);
  const excluded = [];
  const actors = [];
  const doors = [];
  const takeMatches = (prefix, filter = () => true) => {
    const nodes = [];
    source.traverse(object => {
      if (!object.isMesh) return;
      if (normalizeName(object.name).startsWith(normalizeName(prefix)) && filter(object)) nodes.push(object);
    });
    return nodes;
  };
  const detach = (nodes, root) => {
    for (const node of nodes) {
      excluded.push(node.name);
      const leaf = node.clone(true);
      leaf.matrixAutoUpdate = false;
      leaf.matrix.copy(node.matrixWorld);
      root.add(leaf);
      node.parent.remove(node);
    }
  };
  const cloneIntoPivot = (node, pivot, angle) => {
    // Blender hinge->glTF: (hx,hz,-hy); +Z in Blender -> +Y in Three.
    const originalRotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), angle);
    const pivotMatrix = new THREE.Matrix4().compose(pivot, originalRotation, new THREE.Vector3(1, 1, 1));
    const relative = pivotMatrix.invert();
    const child = node.clone(true);
    child.matrixAutoUpdate = false;
    child.matrix.copy(node.matrixWorld).premultiply(relative);
    return child;
  };

  const items = [...spec.movableItems, ...spec.chairTemplates.map(item => ({ ...item, zone: spec.chairZone, floorY: spec.chairZone.floorY }))];
  for (const definition of items) {
      const actor = new THREE.Group();
    actor.name = `Furniture / ${definition.id}`;
    const parts = [];
    for (const prefix of definition.partPrefixes) {
      const matches = takeMatches(prefix);
      for (const node of matches) {
        if (!parts.some(part => part.name === node.name)) parts.push(node);
      }
    }
    if (!parts.length) throw new Error(`No source geometry for movable group ${definition.id}`);
    detach(parts, actor);
    actor.traverse(object => {
      if (!object.isMesh) return;
      object.userData.interactionOwner = definition.id;
      object.userData.interactionKind = 'furniture';
    });
    const bounds = boxOf(actor);
    const rootPosition = actor.position.clone();
    const state = {
      id: definition.id,
      en: definition.en,
      zh: definition.zh,
      root: actor,
      bounds,
      rootPosition,
      originMatrix: actor.matrix.clone(),
      zone: definition.zone,
      floorY: definition.floorY,
      lastPosition: rootPosition.clone(),
    };
    if (!Number.isFinite(definition.floorY)) throw new Error(`Missing finite furniture floor: ${definition.id}`);
    if (bounds.min.y > definition.floorY + .07) throw new Error(`Unexpected furniture base ${definition.id}: ${bounds.min.y}`);
    actor.traverse(object => {
      if (object.isMesh) {
        object.castShadow = !object.material.transmission;
        object.receiveShadow = true;
      }
    });
    if (definition.pointLight) {
      const lightSpec = definition.pointLight;
      const light = new THREE.PointLight(lightSpec.color, lightSpec.dayIntensity, lightSpec.distance, 2);
      light.name = `Mobile glow / ${definition.id}`;
      light.position.fromArray(lightSpec.offset);
      actor.add(light);
      state.associatedLight = light;
      state.lightSpec = lightSpec;
    }
    actors.push(state);
  }

  for (const definition of spec.doors) {
    const baseParts = takeMatches(definition.base);
    if (!baseParts.length) throw new Error(`Missing door geometry: ${definition.base}`);
    const leaf = baseParts.find(object => normalizeName(object.name).startsWith(normalizeName(`${definition.base}.Open leaf`)));
    const lever = baseParts.find(object => normalizeName(object.name).startsWith(normalizeName(`${definition.base}.Lever`)));
    const hingeSource = baseParts.find(object => normalizeName(object.name).startsWith(normalizeName(`${definition.base}.Hinge`)));
    if (!leaf || !lever || !hingeSource) throw new Error(`Door hinge/leaf/handle missing: ${definition.base}`);
    const hingePosition = hingeSource.getWorldPosition(new THREE.Vector3());
    const longEdge = new THREE.Vector3(1, 0, 0).applyQuaternion(leaf.getWorldQuaternion(new THREE.Quaternion()));
    const initialAngle = Math.atan2(-longEdge.z, longEdge.x);
    const expectedAngle = rad(definition.initialAngle);
    const angleError = Math.abs(THREE.MathUtils.euclideanModulo(initialAngle - expectedAngle + Math.PI, Math.PI * 2) - Math.PI);
    if (angleError > .02) throw new Error(`Unexpected source door angle for ${definition.id}: ${THREE.MathUtils.radToDeg(initialAngle)} vs ${definition.initialAngle}`);
    const pivot = new THREE.Group();
    pivot.name = `Door hinged / ${definition.id}`;
    pivot.position.copy(hingePosition);
    pivot.rotation.y = initialAngle;
    hingeSource.userData.stationaryHinge = definition.id;
    const movingMeshes = [leaf, lever].filter(Boolean);
    for (const node of movingMeshes) {
      const part = cloneIntoPivot(node, hingePosition, initialAngle);
      part.userData.interactionOwner = definition.id;
      part.userData.interactionKind = 'door';
      pivot.add(part);
      if (!excluded.includes(node.name)) excluded.push(node.name);
      node.parent.remove(node);
    }
    pivot.traverse(object => {
      if (object.isMesh) {
        object.castShadow = !object.material.transmission;
        object.receiveShadow = true;
      }
    });
    doors.push({
      id: definition.id, base: definition.base, root: pivot, pivotPosition: hingePosition,
      initialAngle, closedAngle: rad(definition.closedAngle),
      openAngle: rad(definition.closedAngle) + rad(definition.initialAngle - definition.closedAngle >= 0 ? spec.doorAnimation.openSwingDegrees : -spec.doorAnimation.openSwingDegrees),
      goalAngle: initialAngle,
      isOpen: true,
      targetOpen: true,
      transition: null,
      en: definition.en, zh: definition.zh,
    });
  }
  return { actors, doors, excluded: new Set(excluded) };
}

export function createInteractions({ source, spec, camera, controls, renderer, studio, audio, onMessage }) {
  const { actors, doors, excluded } = sourceParts(source, spec);
  const controller = { actors, doors, excluded };
  const root = new THREE.Group();
  root.name = 'Interactive furniture and hinged doors';
  for (const actor of actors) root.add(actor.root);
  for (const door of doors) root.add(door.root);
  const wallBoxes = [];
  source.traverse(object => {
    if (!object.isMesh || !object.name.startsWith('STRUCT.') || /Foundation Main|Slab/i.test(object.name)) return;
    wallBoxes.push({ name: object.name, box: boxOf(object) });
  });
  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -.035);
  const pickables = [];
  root.traverse(object => {
    if (object.isMesh && object.userData.interactionOwner) pickables.push(object);
  });
  const highlight = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(), new THREE.Vector3()), 0x79a286);
  highlight.name = 'Selection highlight (not furniture)';
  highlight.visible = false;
  highlight.material.depthTest = false;
  highlight.renderOrder = 11;
  root.add(highlight);

  let enabled = false, active = null, selected = null;
  let hovered = null;
  const originalControlState = { enabled: true, autoRotate: false, rotate: false };
  const abort = new AbortController();
  const signal = abort.signal;
  const report = (message, detail) => onMessage?.(message, detail);
  const action = getLanguageData => {
    const actor = actors.find(item => item.id === getLanguageData);
    return actor ? { en: actor.en, zh: actor.zh } : null;
  };

  function pointerRay(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster;
  }

  function hitTest(event) {
    const ray = pointerRay(event);
    const hits = ray.intersectObjects(pickables, false);
    const first = hits[0];
    if (!first || !root.parent) return first || null;
    const occluders = [];
    root.parent.traverse(object => {
      if (object.isMesh && !pickables.includes(object)) occluders.push(object);
    });
    const obstacle = ray.intersectObjects(occluders, false)[0];
    return obstacle && obstacle.distance + 1e-5 < first.distance ? null : first;
  }

  function hitGround(event) {
    const plane = floorPlane.clone();
    plane.constant = active ? -active.actor.floorY : -.035;
    const intersection = new THREE.Vector3();
    return pointerRay(event).ray.intersectPlane(plane, intersection) ? intersection : null;
  }

  function showSelection(id) {
    selected = id;
    const actor = actors.find(item => item.id === id);
    highlight.visible = enabled && Boolean(actor);
    if (actor) highlight.box.copy(boxOf(actor.root));
    hovered = id;
    canvas.style.cursor = 'grab';
  }

  function selectObject(id) {
    selected = id;
    const actor = actors.find(item => item.id === id);
    highlight.visible = enabled && Boolean(actor);
    if (actor) highlight.box.copy(boxOf(actor.root));
    report('object-selected', { id });
    return Boolean(actor) || Boolean(doors.find(door => door.id === id));
  }

  function actorBounds(actor, position) {
    return actor.bounds.clone().translate(position);
  }

  function validateMove(actor, position) {
    const next = position.clone();
    next.y = actor.rootPosition.y;
    const zone = actor.zone;
    const original = next.clone();
    next.x = THREE.MathUtils.clamp(next.x, zone.xMin, zone.xMax);
    next.z = THREE.MathUtils.clamp(next.z, zone.zMin, zone.zMax);
    const eps = spec.collision.epsilon;
    const candidate = actorBounds(actor, next);
    const outside = candidate.min.x < zone.xMin - eps || candidate.max.x > zone.xMax + eps
      || candidate.min.z < zone.zMin - eps || candidate.max.z > zone.zMax + eps;
    if (outside) return { accepted: false, clamped: next, reason: 'room-boundary', point: position.toArray() };
    for (const wall of wallBoxes) {
      if (candidate.intersectsBox(wall.box)) {
        return { accepted: false, clamped: lastPosition().clone(), reason: wall.name, point: next.toArray() };
      }
    }
    return { accepted: true, clamped: next, point: next.toArray() };
  }

  function lastPosition() {
    return active ? active.lastPosition : new THREE.Vector3();
  }

  function onDown(event) {
    if (!enabled || active || event.button !== 0) return;
    const hit = hitTest(event);
    if (!hit) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    const kind = hit.object.userData.interactionKind;
    const id = hit.object.userData.interactionOwner;
    if (kind === 'door') {
      toggleDoor(id);
      return;
    }
    const actor = actors.find(item => item.id === id);
    if (!actor) return;
    const position = hitGround(event);
    if (!position) return;
    selected = actor;
    originalControlState.enabled = controls.enabled;
    originalControlState.autoRotate = studio.controls.autoRotate;
    originalControlState.rotate = studio.state.rotate;
    studio.cancelCameraTransition?.();
    controls.enabled = false;
    studio.controls.autoRotate = false;
    studio.controls.enabled = false;
    active = {
      actor,
      pointerId: event.pointerId,
      grab: position,
      origin: actor.root.position.clone(),
      lastPosition: actor.root.position.clone(),
      moved: false,
      startedAt: performance.now(),
    };
    try { canvas.setPointerCapture(event.pointerId); } catch {}
    canvas.style.cursor = 'grabbing';
    highlight.box.copy(boxOf(actor.root));
    highlight.visible = true;
    report('furniture-pick', { id, position: actor.root.position.toArray() });
    audio.startDrag();
  }

  function onMove(event) {
    if (!active || event.pointerId !== active.pointerId) return;
    event.preventDefault();
    const point = hitGround(event);
    if (!point) return;
    const requested = active.origin.clone().add(point.clone().sub(active.grab));
    requested.y = active.lastPosition.y;
    const actor = active.actor;
    const result = validateMove(actor, requested);
    if (result.accepted) {
      actor.root.position.copy(result.clamped);
      active.lastPosition.copy(result.clamped);
      active.moved = true;
      actor.lastPosition.copy(result.clamped);
      report('furniture-moved', { id: actor.id, point: result.point });
    } else report('movement-blocked', { id: actor.id, ...result });
    highlight.box.copy(boxOf(actor.root));
    studio.render();
  }

  function finish(event) {
    if (!active || (event && event.pointerId !== undefined && event.pointerId !== active.pointerId)) return;
    const finished = active;
    active = null;
    if (canvas.hasPointerCapture(finished.pointerId)) canvas.releasePointerCapture(finished.pointerId);
    controls.enabled = originalControlState.enabled;
    studio.controls.enabled = originalControlState.enabled;
    studio.controls.autoRotate = originalControlState.autoRotate;
    studio.state.rotate = originalControlState.rotate;
    canvas.style.cursor = enabled ? 'grab' : 'grab';
    audio.stopDrag();
    studio.render();
    if (finished.moved) report('furniture-placed', { id:finished.actor.id, point:finished.actor.root.position.toArray() });
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    studio.setRotate(false);
    studio.controls.enabled = !enabled;
    studio.controls.autoRotate = false;
    controls.enabled = !enabled;
    if (!enabled) {
      finish();
      highlight.visible = false;
      canvas.style.cursor = 'grab';
    }
    root.userData.editEnabled = enabled;
    report('editor-mode', { enabled });
    studio.render();
    return enabled;
  }

  function targetPointFor(id) {
    const actor = actors.find(item => item.id === id);
    if (actor) {
      const parts = actor.root.children.filter(object => object.isMesh);
      const primary = parts.find(object => /Wood_seat_frame|rounded_solid-oak_top|travertine_top/.test(object.name)) || parts[0];
      return boxOf(primary).getCenter(new THREE.Vector3()).project(camera).toArray();
    }
    const door = doors.find(item => item.id === id);
    const body = door?.root.children.find(obj => obj.isMesh);
    if (!body) return null;
    return boxOf(body).getCenter(new THREE.Vector3()).project(camera).toArray();
  }

  function toggleDoor(id) {
    const door = doors.find(item => item.id === id);
    if (!door) return false;
    selected = id;
    door.targetOpen = !door.targetOpen;
    const target = door.targetOpen ? door.openAngle : door.closedAngle;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    door.transition = {
      from: door.root.rotation.y,
      current: door.root.rotation.y,
      to: target,
      started: studio.clockNow(),
      duration: prefersReduced ? 0 : spec.doorAnimation.durationMs,
    };
    door.isOpen = null;
    root.updateMatrixWorld(true);
    audio.door(door.targetOpen);
    report('door-transition', { id, targetOpen:door.targetOpen, initialAngle:door.initialAngle, closedAngle:door.closedAngle, initialQuaternion:door.root.quaternion.toArray(), hinge:door.pivotPosition.toArray() });
    studio.render();
    return true;
  }

  function update(now, deltaMs) {
    let changed = false;
    for (const door of doors) {
      const transition = door.transition;
      if (!transition) continue;
      transition.elapsed = (transition.elapsed || 0) + (transition.duration ? deltaMs : transition.duration);
      const ratio = transition.duration ? Math.min(1, transition.elapsed / transition.duration) : 1;
      const next = THREE.MathUtils.lerp(transition.from, transition.to, ease(ratio));
      if (transition.current !== next) changed = true;
      transition.current = next;
      door.root.rotation.y = next;
      if (ratio >= 1) {
        door.root.rotation.y = transition.to;
        door.angle = transition.to;
        door.isOpen = door.targetOpen;
        door.transition = null;
        report('door-final', { id:door.id, isOpen:door.isOpen, quaternion:door.root.quaternion.toArray() });
      }
    }
    for (const actor of actors) {
      if (actor.associatedLight) {
        actor.associatedLight.intensity = studio.state.night ? actor.lightSpec.nightIntensity : actor.lightSpec.dayIntensity;
      }
    }
    return changed;
  }

  function reset() {
    finish();
    for (const actor of actors) {
      actor.root.position.copy(actor.rootPosition);
      actor.root.quaternion.identity();
      actor.root.scale.set(1, 1, 1);
      actor.lastPosition.copy(actor.rootPosition);
    }
    for (const door of doors) {
      door.root.rotation.y = door.initialAngle;
      door.transition = null;
      door.targetOpen = true;
      door.isOpen = true;
    }
    showSelection(null);
    studio.render();
  }

  function getActor(id) {
    return actors.find(actor => actor.id === id);
  }

  function getState() {
    return {
      enabled,
      dragging: active ? { id:active.actor.id, pointerId:active.pointerId, moved:active.moved } : null,
      selected: selected?.id || null,
      actors: actors.map(actor => ({
        id: actor.id,
        position: actor.root.position.toArray(),
        matrix: actor.root.matrixWorld.toArray(),
        floorY: actor.root.position.y,
        sourceBase: actor.bounds.min.toArray(),
      })),
      doors: doors.map(door => ({
        id:door.id,
        angle:door.root.rotation.y,
        isOpen:door.isOpen,
        targetOpen:door.targetOpen,
        transitioning:Boolean(door.transition),
        initialAngle:door.initialAngle,
        closedAngle:door.closedAngle,
        openAngle:door.openAngle,
        quaternion:door.root.quaternion.toArray(),
        hinge:door.pivotPosition.toArray(),
      })),
    };
  }

  for (const [type, handler] of Object.entries({
    pointerdown:onDown, pointermove:onMove, pointerup:finish, pointercancel:finish,
    lostpointercapture:finish,
  })) canvas.addEventListener(type, handler, { signal, capture:true });
  window.addEventListener('pointerup', finish, { signal, capture:true });
  canvas.addEventListener('pointermove', event => {
    if (!enabled || active) return;
    const hit = hitTest(event);
    hovered = hit?.object?.userData?.interactionOwner || null;
    canvas.style.cursor = hovered ? 'grab' : 'grab';
  }, { signal });

  return {
    root,
    get excluded() { return excluded; },
    actors,
    doors,
    get enabled() { return enabled; },
    getState,
    action,
    setEnabled,
    reset,
    toggleDoor,
    update,
    finish,
    targetPointFor,
    getActor,
    selectObject,
    validateMove: (id, point) => validateMove(getActor(id), new THREE.Vector3(...point)),
    dispose() {
      abort.abort();
      finish();
      audio.dispose();
    },
  };
}
