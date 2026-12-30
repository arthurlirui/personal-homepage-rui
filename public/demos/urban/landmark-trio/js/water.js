import * as THREE from 'three';

// 水体动态引擎：
//  - 原版哈利法塔湖面：实时起伏 + 反射与日光闪点（Source C.pool 识别）；
//  - 迪拜相框三层新月叠水与两级弧形水帘：色带/水雾沿弧面向下流动；
//  - 源 fountainJets：按原 phase 缩放起伏 + 微粒水珠（每个喷射点各 18 粒）。
// 只改现有水面材质，不改原模型拓扑；树列、行人、灯光秀的时间轴各不相干。
const WATER_COLOR = 0x3d99ad;
const CASCADE_PREFIX = 'crescent-tier-';

const WATER_VERT = `
  varying vec3 vWorld;
  varying vec3 vNormalWorld;
  varying vec3 vWaveNormal;
  void main() {
    vec3 p = position;
    vec3 worldRest = (modelMatrix * vec4(p, 1.0)).xyz;
    float sy = max(length(modelMatrix[1].xyz), 0.000001);
    float phase = uTime * 1.35;
    float amp = uWaveHeight / sy;
    if (uMode < 0.5) {
      p.y += (sin(worldRest.x * 0.45 + phase) * cos(worldRest.z * 0.58 - phase * 0.5)
        + sin(worldRest.x * 1.9 + worldRest.z * 2.3 + phase * 0.9) * 0.36) * amp;
    }
    vec4 world = modelMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    float dx = cos(worldRest.x * 0.45 + phase) * amp * 0.45;
    float dz = sin(worldRest.z * 0.72 - phase * 0.3) * amp * 0.58;
    vWaveNormal = normalize(vec3(-dx, 1.0, -dz));
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;
const WATER_FRAG = `
  varying vec3 vWorld;
  varying vec3 vNormalWorld;
  varying vec3 vWaveNormal;
  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 sun = normalize(vec3(-0.39, 0.82, 0.43));
    vec3 N = normalize(vWaveNormal);
    float lambert = max(dot(N, sun), 0.0);
    float curve1 = sin(vWorld.x * 1.1 + vWorld.z * 0.8 + uTime * 2.0);
    float curve2 = sin(vWorld.x * 3.9 - vWorld.z * 5.7 + uTime * 1.55);
    float lines = pow(max(0.0, curve2), 8.0) * 0.34 + pow(max(0.0, curve1), 12.0) * 0.16;
    vec3 deep = vec3(0.015, 0.10, 0.20);
    vec3 shallow = vec3(0.028, 0.34, 0.43);
    vec3 water = mix(deep, shallow, 0.5 + 0.32 * sin(vWorld.x * 0.52 + vWorld.z * 0.7 + uTime * 0.4));
    vec3 reflected = mix(vec3(0.33, 0.53, 0.69), vec3(0.58, 0.73, 0.84), 0.45 + 0.3 * curve2);
    float fresnel = pow(1.0 - abs(dot(N, V)), 2.8);
    float specular = pow(max(0.0, dot(reflect(-sun, N), V)), 56.0);
    float glint = pow(max(0.0, sin(vWorld.x * 12.0 + vWorld.z * 9.3 + uTime * 1.1)), 22.0);
    glint *= pow(max(0.0, dot(N, sun)), 1.4);
    vec3 color = mix(water, reflected, fresnel * 0.48);
    color *= 0.56 + lambert * 0.62;
    color += lines * vec3(0.42, 0.72, 0.86);
    color += vec3(0.88, 0.94, 1.0) * (specular * 0.92 + glint * 1.1);
    if (uMode > 0.5) {
      float streaks = pow(0.5 + 0.5 * sin(vWorld.y * 38.0 - uTime * 8.5 + sin(vWorld.x * 1.7)), 3.0);
      float foam = pow(0.5 + 0.5 * sin(vWorld.x * 13.0 - uTime * 5.5 + vWorld.z * 16.0), 4.0);
      color = mix(color, vec3(0.83, 0.95, 0.97), streaks * 0.42 + foam * 0.35);
      gl_FragColor = vec4(color, 0.48 + streaks * 0.42 + foam * 0.1);
    } else {
      gl_FragColor = vec4(color, 0.86);
    }
  }
`;
const PARTICLE_VERT = `
  attribute vec4 aSeed;
  varying float vFade;
  void main() {
    float life = fract(uTime * 0.68 + aSeed.x);
    float arc = 4.0 * life * (1.0 - life);
    vec2 outward = normalize(vec2(aSeed.y - 0.5, aSeed.z - 0.5) + vec2(0.001));
    float burst = uBurstHeight / max(uScaleY, 1e-8);
    vec3 p = position;
    p.x += outward.x * life * uSpread;
    p.z += outward.y * life * uSpread;
    p.y += arc * burst;
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(38.0 / max(-mvPosition.z, 0.4), 1.1, 5.0);
    vFade = smoothstep(1.0, 0.45, life);
  }
`;
const PARTICLE_FRAG = `
  varying float vFade;
  void main() {
    float disc = 1.0 - smoothstep(0.18, 0.5, length(gl_PointCoord - 0.5));
    if (disc <= 0.0) discard;
    gl_FragColor = vec4(0.78, 0.94, 1.0, disc * vFade * 0.72);
  }
`;

export function createWaterSystem() {
  let time = 0;
  let night = false;
  const waterRecords = [];
  const jetRecords = [];
  const stats = {
    animated: true, tables: 0, surfaces: 0, cascades: 0,
    fountainJets: 0, sprayParticles: 0, time: 0,
  };

  function enhanceWaterMesh(mesh, mode) {
    if (mesh.userData.waterAnimated) return false;
    const modeCascade = mode === 'cascade';
    const uniforms = {
      uTime: { value: 0 },
      uMode: { value: modeCascade ? 1 : 0 },
      uWaveHeight: { value: modeCascade ? 0 : 0.022 },
      uScaleY: { value: 1 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `uniform float uTime;
        uniform float uMode;
        uniform float uWaveHeight;
        uniform float uScaleY;
        ${WATER_VERT}`,
      fragmentShader: `uniform float uTime;
        uniform float uMode;
        ${WATER_FRAG}`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.NormalBlending,
    });
    material.userData.animatedWater = true;
    material.userData.baseEmissiveIntensity = 1;
    mesh.material = material;
    mesh.castShadow = false; // 波动表面不给静态阴影图留下波纹残影
    mesh.receiveShadow = false;
    mesh.userData.waterAnimated = true;
    mesh.userData.materials = [material];
    waterRecords.push({ mesh, uniforms });
    stats.surfaces += 1;
    if (modeCascade) stats.cascades += 1;
    return true;
  }

  function addJetParticles(group) {
    const count = 18;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      // 微粒群的“喷口”取源曲面水柱上扬段; x/z 加在偏弯方向构成喷花壳
      positions[i * 3] = 0.040;
      positions[i * 3 + 1] = 0.022;
      positions[i * 3 + 2] = -0.09;
      const seed = () => Math.random();
      seeds[i * 4] = seed();
      seeds[i * 4 + 1] = seed();
      seeds[i * 4 + 2] = seed();
      seeds[i * 4 + 3] = seed();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    const uniforms = {
      uTime: { value: 0 },
      uBurstHeight: { value: 0.075 },
      uScaleY: { value: 1 },
      uSpread: { value: 0.09 },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `uniform float uTime;
        uniform float uBurstHeight;
        uniform float uScaleY;
        uniform float uSpread;
        ${PARTICLE_VERT}`,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    points.name = 'fountain-spray';
    group.add(points);
    return { points, uniforms };
  }

  function attach(towers) {
    for (const tower of towers) {
      // Burj 湖面 C.pool + Dubai Frame 三层叠水、弧形水帘
      tower.model.traverse((mesh) => {
        if (!mesh.isMesh) return;
        const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const hex = material?.color?.getHex?.();
        if (hex === WATER_COLOR) enhanceWaterMesh(mesh, 'lake');
        else if (/curved-cascade/i.test(mesh.name)) enhanceWaterMesh(mesh, 'cascade');
        else if (/^crescent-tier-\d+-water$/i.test(mesh.name)) enhanceWaterMesh(mesh, 'lake');
      });
      const jets = tower.model.userData.fountainJets || [];
      for (const jet of jets) {
        if (jet.group.userData.waterAnimated) continue;
        jet.group.userData.waterAnimated = true;
        const spray = addJetParticles(jet.group);
        jetRecords.push({ jet, spray });
        stats.fountainJets += 1;
        stats.sprayParticles += 18;
      }
    }
  }

  function updateCameraWaveScale() {
    for (const record of waterRecords) {
      const m = record.mesh.matrixWorld.elements;
      const sy = Math.max(Math.hypot(m[4], m[5], m[6]), 1e-7);
      // Small physical amplitude after all of the model's existing unit transforms.
      record.uniforms.uScaleY.value = sy;
      record.uniforms.uWaveHeight.value = record.mesh.name.includes('curved') ? 0 : Math.min(0.026, sy * 0.00004 + 0.00002);
    }
    for (const { jet, spray } of jetRecords) {
      const m = jet.group.matrixWorld.elements;
      const sy = Math.max(Math.hypot(m[4], m[5], m[6]), 1e-7);
      spray.uniforms.uScaleY.value = sy;
      spray.uniforms.uBurstHeight.value = 0.033 + Math.min(sy * 0.00009, 0.018);
    }
  }

  return {
    attach,
    updateCameraWaveScale,
    stats,
    update(dt) {
      time += dt;
      stats.time = time;
      for (const record of waterRecords) record.uniforms.uTime.value = time;
      // 同源 world-landmarks 的相位：0.42 + 0.58 * (sin(time * 1.7 + phase) * .5 + .5)
      for (const { jet, spray } of jetRecords) {
        const pulse = 0.42 + 0.58 * (Math.sin(time * 1.7 + jet.phase) * 0.5 + 0.5);
        jet.group.scale.y = pulse;
        jet.group.rotation.z = Math.sin(time * 0.72 + jet.phase) * 0.035;
        spray.uniforms.uTime.value = time;
      }
      return time;
    },
  };
}
