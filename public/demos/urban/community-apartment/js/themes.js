import * as THREE from 'three';

// Mutate only named palette roles. Mapping/transparent/emissive properties are never replaced.
export function createThemeStore(model, data) {
  const locked = new Set(data.lockedMaterials || []);
  const records = new Map();
  model.traverse(object => {
    if (!object.isMesh || !object.material) return;
    for (const material of (Array.isArray(object.material) ? object.material : [object.material])) {
      if (records.has(material.uuid)) continue;
      records.set(material.uuid, {
        material,
        name: material.name,
        baseColor: material.color?.clone() || new THREE.Color(0xffffff),
        locked: locked.has(material.name) || Boolean(material.map),
        baseline: {
          transmission: material.transmission || 0,
          roughness: material.roughness,
          metalness: material.metalness,
          opacity: material.opacity,
          hasMap: Boolean(material.map),
          emissiveIntensity: material.emissiveIntensity,
        },
      });
    }
  });

  function inspect(scheme) {
    return {
      scheme: scheme.id,
      materials: [...records.values()].map(record => ({
        name: record.name,
        color: record.material.color?.getHexString(),
        locked: record.locked,
        missing: !record.locked && !(scheme.materials[record.name]),
        map: Boolean(record.material.map),
        transmission: record.material.transmission || 0,
        roughness: record.material.roughness,
        metalness: record.material.metalness,
      })),
      missingRoles: Object.keys(scheme.materials).filter(name => ![...records.values()].some(r => r.name === name)),
    };
  }

  function apply(scheme) {
    let changed = 0;
    for (const record of records.values()) {
      const oldColor = record.material.color?.clone();
      // An allowlisted role must be known to this particular asset. The source is the fallback.
      const value = record.locked ? record.baseColor : new THREE.Color(scheme.materials[record.name] || record.baseColor);
      record.material.color?.copy(value);
      if (oldColor && !oldColor.equals(value)) changed++;
      record.material.transmission = record.baseline.transmission;
      record.material.roughness = record.baseline.roughness;
      record.material.metalness = record.baseline.metalness;
      record.material.opacity = record.baseline.opacity;
      record.material.needsUpdate = false;
      if (record.baseline.hasMap && !record.material.map) {
        throw new Error(`Artwork texture was destroyed while applying theme: ${record.name}`);
      }
    }
    return { scheme: scheme.id, changed, ...inspect(scheme) };
  }

  function colorOf(role) {
    const record = [...records.values()].find(item => item.name === role);
    if (!record) throw new Error(`Missing material role: ${role}`);
    return record.material.color.getHexString();
  }

  function verifyLocked(before, after) {
    if (before.lockedMaterials === after.lockedMaterials) return true;
    throw new Error('Locked material changed during scheme switch');
  }

  return { records, apply, inspect, colorOf, verifyLocked };
}

export async function loadSchemes() {
  const response = await fetch('./data/design-schemes.json', { cache: 'no-store' });
  if (!response.ok) throw new Error(`装修方案数据加载失败 / Palette data failed: ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data.schemes) || data.schemes.length !== 4) throw new Error('Expected four complete design schemes');
  const defaultScheme = data.schemes.find(scheme => scheme.id === data.defaultScheme) || data.schemes[0];
  return { data, defaultScheme };
}

export function schemeMap(data) {
  return new Map(data.schemes.map(scheme => [scheme.id, scheme]));
}
