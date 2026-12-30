'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ExternalLink, Pause, Play } from 'lucide-react'
import { pick, useLang } from '@/components/context/LanguageContext'
import { humanModelPacks, humanModels, type HumanModelSpec } from '@/data/humanModels'
import type * as THREE from 'three'
import type { GLTF, GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'

type DemoStatus = 'idle' | 'loading' | 'ready' | 'partial' | 'error'

interface HumanCell {
  model: THREE.Group
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  mixer: THREE.AnimationMixer | null
  autoAngle: number
  manualAngle: number
  rotationSpeed: number
}

interface DemoControls {
  syncPlayback: () => void
  draw: () => void
}

interface DragState {
  pointerId: number
  cellIndex: number
  startX: number
  startAngle: number
}

export default function HumanModelMatrix() {
  const { lang } = useLang()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const matrixRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cellsRef = useRef<HumanCell[]>([])
  const controlsRef = useRef<DemoControls | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const selectedCellRef = useRef(0)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)
  const [failedIds, setFailedIds] = useState<string[]>([])
  const [status, setStatus] = useState<DemoStatus>('idle')

  const applyPaused = useCallback((value: boolean) => {
    pausedRef.current = value
    setPaused(value)
    for (const cell of cellsRef.current) {
      if (cell.mixer) cell.mixer.timeScale = value ? 0 : 1
    }
    controlsRef.current?.syncPlayback()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const matrix = matrixRef.current
    const canvas = canvasRef.current
    if (!root || !matrix || !canvas) return
    const matrixElement: HTMLDivElement = matrix
    const canvasElement: HTMLCanvasElement = canvas

    let disposed = false
    let loadStarted = false
    let visible = false
    let pageVisible = !document.hidden
    let renderer: THREE.WebGLRenderer | null = null
    let groundGeometry: THREE.CircleGeometry | null = null
    let groundMaterial: THREE.MeshBasicMaterial | null = null
    let animationFrame: number | null = null
    let previousFrame = 0
    let viewportWidth = 0
    let viewportHeight = 0
    let initialMotionTimer: number | undefined
    const cells: HumanCell[] = []
    const failed: string[] = []
    cellsRef.current = cells

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      pausedRef.current = true
      initialMotionTimer = window.setTimeout(() => {
        if (!disposed) applyPaused(true)
      }, 0)
    }

    function resize() {
      if (disposed) return
      const bounds = matrixElement.getBoundingClientRect()
      viewportWidth = Math.max(1, Math.round(bounds.width))
      viewportHeight = Math.max(1, Math.round(bounds.height))
      if (!renderer) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(viewportWidth, viewportHeight, false)
      draw()
    }

    function draw() {
      if (!renderer || disposed || viewportWidth < 2 || viewportHeight < 2) return
      renderer.setScissorTest(false)
      for (let index = 0; index < cells.length; index++) {
        const col = index % 3
        const row = Math.floor(index / 3)
        const left = Math.round((col * viewportWidth) / 3)
        const right = Math.round(((col + 1) * viewportWidth) / 3)
        const top = Math.round((row * viewportHeight) / 3)
        const bottom = Math.round(((row + 1) * viewportHeight) / 3)
        const width = Math.max(1, right - left)
        const height = Math.max(1, bottom - top)
        const cell = cells[index]
        cell.camera.aspect = width / height
        cell.camera.updateProjectionMatrix()
        cell.model.rotation.y = cell.autoAngle + cell.manualAngle
        renderer.setViewport(left, viewportHeight - bottom, width, height)
        renderer.setScissor(left, viewportHeight - bottom, width, height)
        renderer.setScissorTest(true)
        renderer.clear(true, true, false)
        renderer.render(cell.scene, cell.camera)
      }
      renderer.setScissorTest(false)
    }

    function tick(now: number) {
      animationFrame = null
      if (disposed) return
      if (now - previousFrame >= 1000 / 30) {
        const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 0
        previousFrame = now
        if (!pausedRef.current) {
          for (const cell of cells) {
            cell.autoAngle += delta * cell.rotationSpeed
            cell.mixer?.update(delta)
          }
        }
        draw()
      }
      if (visible && pageVisible && !pausedRef.current && cells.length > 0) {
        animationFrame = window.requestAnimationFrame(tick)
      }
    }

    function syncPlayback() {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
      animationFrame = null
      previousFrame = 0
      if (visible && pageVisible && !pausedRef.current && cells.length > 0) {
        animationFrame = window.requestAnimationFrame(tick)
      }
    }

    controlsRef.current = { syncPlayback, draw }

    function stopForContextLoss(event: Event) {
      event.preventDefault()
      if (disposed) return
      setStatus('error')
      controlsRef.current?.syncPlayback()
    }

    async function loadModels() {
      if (loadStarted || disposed) return
      loadStarted = true
      setStatus('loading')
      try {
        const [THREE, { GLTFLoader }] = await Promise.all([
          import('three'),
          import('three/addons/loaders/GLTFLoader.js'),
        ])
        if (disposed) return

        renderer = new THREE.WebGLRenderer({
          canvas: canvasElement,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        })
        renderer.setClearColor(0xffffff, 0)
        renderer.autoClear = false
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.06
        canvasElement.addEventListener('webglcontextlost', stopForContextLoss)
        groundGeometry = new THREE.CircleGeometry(1, 40)
        groundMaterial = new THREE.MeshBasicMaterial({
          color: 0x425465,
          transparent: true,
          opacity: 0.13,
          depthWrite: false,
        })
        resize()

        for (const spec of humanModels) {
          await Promise.resolve()
          if (disposed) return
          try {
            const cell = await loadHumanCell(THREE, GLTFLoader, spec, renderer, groundGeometry, groundMaterial)
            if (disposed) {
              cell.mixer?.stopAllAction()
              disposeScene(cell.scene)
              return
            }
            cells.push(cell)
          } catch (error) {
            failed.push(spec.id)
            console.warn(`Unable to load human model: ${spec.id}`, error)
          }
          if (disposed) return
          setLoadedCount(cells.length)
          setFailedIds([...failed])
          draw()
        }
        if (!disposed) {
          setStatus(failed.length === 0 ? 'ready' : cells.length > 0 ? 'partial' : 'error')
          draw()
          syncPlayback()
        }
      } catch (error) {
        if (!disposed) {
          console.error('Unable to initialise the human model viewer', error)
          setStatus('error')
        }
      }
    }

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadObserver.disconnect()
          void loadModels()
        }
      },
      { rootMargin: '240px', threshold: 0.01 }
    )
    const playbackObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncPlayback()
      },
      { threshold: 0.08 }
    )
    loadObserver.observe(root)
    playbackObserver.observe(root)

    // A deep link should prepare the models even if anchor scrolling is delayed.
    if (window.location.hash === '#human-body') {
      window.setTimeout(() => {
        if (!disposed) void loadModels()
      }, 0)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(matrixElement)

    function onVisibilityChange() {
      pageVisible = !document.hidden
      syncPlayback()
    }

    function onMotionChange(event: MediaQueryListEvent) {
      if (event.matches) applyPaused(true)
    }

    document.addEventListener('visibilitychange', onVisibilityChange)
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      disposed = true
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
      if (initialMotionTimer !== undefined) window.clearTimeout(initialMotionTimer)
      loadObserver.disconnect()
      playbackObserver.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener('change', onMotionChange)
      canvasElement.removeEventListener('webglcontextlost', stopForContextLoss)
      if (dragRef.current && canvas.hasPointerCapture(dragRef.current.pointerId)) {
        canvas.releasePointerCapture(dragRef.current.pointerId)
      }
      dragRef.current = null
      for (const cell of cells) {
        cell.mixer?.stopAllAction()
        disposeScene(cell.scene)
      }
      groundGeometry?.dispose()
      groundMaterial?.dispose()
      renderer?.dispose()
      cellsRef.current = []
      controlsRef.current = null
    }
  }, [applyPaused])

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    if (event.button !== 0) return
    const index = cellAt(event)
    if (index < 0 || !cellsRef.current[index]) return
    selectedCellRef.current = index
    dragRef.current = {
      pointerId: event.pointerId,
      cellIndex: index,
      startX: event.clientX,
      startAngle: cellsRef.current[index].manualAngle,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    event.currentTarget.focus({ preventScroll: true })
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const cell = cellsRef.current[drag.cellIndex]
    if (!cell) return
    cell.manualAngle = drag.startAngle + (event.clientX - drag.startX) * 0.012
    controlsRef.current?.draw()
  }

  function endDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const cell = cellsRef.current[selectedCellRef.current]
    if (!cell) return
    event.preventDefault()
    cell.manualAngle += event.key === 'ArrowLeft' ? -Math.PI / 12 : Math.PI / 12
    controlsRef.current?.draw()
  }

  function cellAt(event: PointerEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    if (x < 0 || x >= 1 || y < 0 || y >= 1) return -1
    return Math.min(2, Math.floor(x * 3)) + Math.min(2, Math.floor(y * 3)) * 3
  }

  const title = pick('Interactive Human Models', '交互式人体模型', lang)
  const statusText =
    status === 'idle'
      ? pick('Models load near this section', '将在接近此区域时加载人体模型', lang)
      : status === 'loading'
        ? pick(`Loading characters ${loadedCount} / ${humanModels.length}`, `正在加载角色 ${loadedCount} / ${humanModels.length}`, lang)
        : status === 'error'
          ? pick('WebGL is unavailable. Character descriptions and asset sources remain available.', '当前浏览器无法启动全部模型，仍可查看角色介绍与素材来源。', lang)
          : status === 'partial'
            ? pick(`${loadedCount} of ${humanModels.length} characters loaded`, `已加载 ${loadedCount} / ${humanModels.length} 名角色`, lang)
            : pick('9 live models with skeletal animation', '九名带真实骨骼动画的人物模型', lang)

  return (
    <section
      ref={rootRef}
      className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-5"
      aria-labelledby="human-model-matrix-title"
      data-demo-status={status}
      data-loaded-models={loadedCount}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent/70">
            {pick('Full-body characters · 3 × 3', '全身人物模型 · 3 × 3', lang)}
          </p>
          <h3 id="human-model-matrix-title" className="mt-1 font-serif text-lg font-semibold text-slate-900">
            {title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            {pick(
              'Drag a character to inspect it. Idle animation and turntable motion pause offscreen.',
              '拖拽角色查看不同角度，骨骼动画与旋转会在离开页面区域后暂停。',
              lang
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => applyPaused(!pausedRef.current)}
          disabled={status === 'error'}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-accent/30 hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
          aria-pressed={paused}
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
          {paused ? pick('Resume animation', '继续动画', lang) : pick('Pause animation', '暂停动画', lang)}
        </button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100 pb-1">
        <div ref={matrixRef} className="relative min-w-[672px] overflow-hidden bg-[#eef2f4]">
          <div className="grid grid-cols-3">
            {humanModels.map((model, index) => (
              <div
                key={model.id}
                data-model-id={model.id}
                className="relative aspect-square border-b border-r border-slate-200/70 bg-gradient-to-b from-white to-slate-100 last:border-r-0 [&:nth-child(3n)]:border-r-0 [&:nth-last-child(-n+3)]:border-b-0"
              >
                <span className="absolute left-3 top-2.5 z-20 text-[10px] font-semibold tabular-nums text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {failedIds.includes(model.id) && (
                  <p className="absolute inset-x-3 top-14 z-10 text-center text-[11px] leading-relaxed text-slate-500">
                    {pick('Model unavailable', '模型暂未加载', lang)}
                  </p>
                )}
                <div className="pointer-events-none absolute inset-x-1 bottom-2 z-20 text-center">
                  <p className="text-xs font-semibold text-slate-800">{pick(model.name, model.nameZh, lang)}</p>
                  {lang === 'zh' && <p className="mt-0.5 text-[10px] text-slate-400">{model.name}</p>}
                </div>
              </div>
            ))}
          </div>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 z-10 h-full w-full cursor-grab touch-pan-y outline-none active:cursor-grabbing"
            role="img"
            tabIndex={0}
            aria-label={pick(
              'Nine animated human characters. Drag a character or use the left and right arrow keys to rotate the selected model.',
              '九名动态人体模型。拖拽人物，或使用左右方向键旋转当前选中的人物。',
              lang
            )}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onKeyDown={onKeyDown}
          />
          {status !== 'ready' && (
            <div className="pointer-events-none absolute inset-x-0 top-4 z-30 flex justify-center">
              <span
                className={`max-w-[calc(100%-2rem)] rounded-full border px-3 py-1 text-[11px] shadow-sm backdrop-blur ${
                  status === 'error'
                    ? 'border-amber-200 bg-amber-50/95 text-amber-800'
                    : 'border-slate-200 bg-white/90 text-slate-500'
                }`}
                role="status"
                aria-live="polite"
              >
                {statusText}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>{status === 'ready' ? statusText : pick('Idle animation · drag · keyboard rotation', '待机动画 · 拖拽 · 键盘旋转', lang)}</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {(Object.keys(humanModelPacks) as Array<keyof typeof humanModelPacks>).map((pack) => (
            <a
              key={pack}
              href={humanModelPacks[pack].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              {humanModelPacks[pack].label} · CC0
              <ExternalLink size={11} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

async function loadHumanCell(
  THREE: typeof import('three'),
  Loader: typeof GLTFLoader,
  spec: HumanModelSpec,
  renderer: THREE.WebGLRenderer,
  groundGeometry: THREE.CircleGeometry,
  groundMaterial: THREE.MeshBasicMaterial
): Promise<HumanCell> {
  const gltf: GLTF = await new Loader().loadAsync(spec.model)
  const model = gltf.scene
  const mixer = gltf.animations.length > 0 ? new THREE.AnimationMixer(model) : null
  if (mixer) {
    const clip =
      gltf.animations.find((item) => item.name === spec.animationClip) ??
      gltf.animations.find((item) => /idle/i.test(item.name)) ??
      gltf.animations[0]
    if (clip) {
      const action = mixer.clipAction(clip)
      action.setLoop(THREE.LoopRepeat, Infinity)
      action.play()
    }
  }
  mixer?.update(0)

  const bounds = new THREE.Box3().setFromObject(model)
  const size = bounds.getSize(new THREE.Vector3())
  if (![size.x, size.y, size.z].every(Number.isFinite) || size.y <= 0) {
    throw new Error(`Invalid model bounds for ${spec.id}`)
  }
  const height = 1.8
  const scale = height / size.y
  const center = bounds.getCenter(new THREE.Vector3())
  model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale)
  model.scale.setScalar(scale)

  const root = new THREE.Group()
  root.add(model)
  const scene = new THREE.Scene()
  scene.add(new THREE.HemisphereLight(0xf0f5ff, 0x6d6173, 2.15))
  const key = new THREE.DirectionalLight(0xfff0df, 3.1)
  key.position.set(4, 6, 5)
  scene.add(key)
  const fill = new THREE.DirectionalLight(0xcce5ff, 1.2)
  fill.position.set(-3, 3, -4)
  scene.add(fill)

  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.025
  ground.scale.set(0.72, 0.72, 0.72)
  scene.add(ground)
  scene.add(root)

  const width = size.x * scale
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 100)
  const verticalDistance = height / (2 * Math.tan((32 * Math.PI) / 360))
  const horizontalDistance = width / (2 * Math.tan((32 * Math.PI) / 360))
  const distance = Math.max(verticalDistance, horizontalDistance) * 1.32
  camera.position.set(distance * 0.42, height * 0.58, distance)
  camera.lookAt(0, height * 0.5, 0)

  renderer.compile(scene, camera)
  return {
    model: root,
    scene,
    camera,
    mixer,
    autoAngle: -0.12,
    manualAngle: 0,
    rotationSpeed: spec.rotationSpeed,
  }
}

function disposeScene(scene: THREE.Scene) {
  const geometries = new Set<THREE.BufferGeometry>()
  const materials = new Set<THREE.Material>()
  const textures = new Set<THREE.Texture>()
  scene.traverse((object) => {
    const mesh = object as THREE.Mesh
    if (mesh.geometry) geometries.add(mesh.geometry)
    if (mesh.material) {
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
        materials.add(material)
        for (const value of Object.values(material)) {
          if (value && (value as THREE.Texture).isTexture) {
            textures.add(value as THREE.Texture)
          }
        }
      }
    }
  })
  for (const geometry of geometries) geometry.dispose()
  for (const material of materials) material.dispose()
  for (const texture of textures) texture.dispose()
}
