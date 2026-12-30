'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { ExternalLink, Pause, Play } from 'lucide-react'
import { pick, useLang } from '@/components/context/LanguageContext'
import { plantModels, type PlantModelSpec } from '@/data/plantModels'
import type * as THREE from 'three'
import type { ThreeJSTreeGen, TreeLODGroup } from 'threejs-tree-gen'

type DemoStatus = 'idle' | 'loading' | 'ready' | 'error'

interface PlantCell {
  source: ThreeJSTreeGen
  model: TreeLODGroup
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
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
  startY: number
  startAngle: number
}

export default function PlantModelMatrix() {
  const { lang } = useLang()
  const rootRef = useRef<HTMLDivElement | null>(null)
  const matrixRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const cellsRef = useRef<PlantCell[]>([])
  const controlsRef = useRef<DemoControls | null>(null)
  const dragRef = useRef<DragState | null>(null)
  const selectedCellRef = useRef(0)
  const pausedRef = useRef(false)
  const [paused, setPaused] = useState(false)
  const [loadedCount, setLoadedCount] = useState(0)
  const [status, setStatus] = useState<DemoStatus>('idle')

  const applyPaused = useCallback((value: boolean) => {
    pausedRef.current = value
    setPaused(value)
    controlsRef.current?.syncPlayback()
  }, [])

  useEffect(() => {
    const root = rootRef.current
    const matrix = matrixRef.current
    const canvas = canvasRef.current
    if (!root || !matrix || !canvas) return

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
    const cells: PlantCell[] = []
    cellsRef.current = cells

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionQuery.matches) {
      pausedRef.current = true
      initialMotionTimer = window.setTimeout(() => {
        if (!disposed) applyPaused(true)
      }, 0)
    }

    function resize() {
      if (disposed || !matrix) return
      const bounds = matrix.getBoundingClientRect()
      viewportWidth = Math.max(1, Math.round(bounds.width))
      viewportHeight = Math.max(1, Math.round(bounds.height))
      if (!renderer) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(viewportWidth, viewportHeight, false)
      for (const cell of cells) {
        cell.camera.aspect = 1
        cell.camera.updateProjectionMatrix()
      }
      draw()
    }

    function draw() {
      if (!renderer || disposed || viewportWidth < 2 || viewportHeight < 2) return
      const T = renderer as THREE.WebGLRenderer
      T.setScissorTest(false)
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
        T.setViewport(left, viewportHeight - bottom, width, height)
        T.setScissor(left, viewportHeight - bottom, width, height)
        T.setScissorTest(true)
        T.clear(true, true, false)
        cell.model.rotation.y = cell.autoAngle + cell.manualAngle
        T.render(cell.scene, cell.camera)
      }
      T.setScissorTest(false)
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
            cell.source.updateWind(now / 1000, 0.2)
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

    const controls: DemoControls = { syncPlayback, draw }
    controlsRef.current = controls

    async function loadPlants() {
      if (loadStarted) return
      loadStarted = true
      setStatus('loading')
      try {
        const [THREE, treeGen] = await Promise.all([import('three'), import('threejs-tree-gen')])
        if (disposed) return

        renderer = new THREE.WebGLRenderer({
          canvas: canvas as HTMLCanvasElement,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        })
        renderer.setClearColor(0xffffff, 0)
        renderer.autoClear = false
        renderer.outputColorSpace = THREE.SRGBColorSpace
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.12

        groundGeometry = new THREE.CircleGeometry(1, 48)
        groundMaterial = new THREE.MeshBasicMaterial({
          color: 0x38523a,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
        })
        resize()

        for (const [index, spec] of plantModels.entries()) {
          await Promise.resolve()
          if (disposed) return
          const cell = createPlantCell(THREE, treeGen, spec, index, groundGeometry, groundMaterial)
          cells.push(cell)
          setLoadedCount(cells.length)
        }
        if (!disposed) {
          setStatus('ready')
          draw()
          syncPlayback()
        }
      } catch (error) {
        if (!disposed) {
          console.error('Unable to initialise the procedural plant demo', error)
          setStatus('error')
        }
      }
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) void loadPlants()
        syncPlayback()
      },
      { rootMargin: '240px', threshold: 0.01 }
    )
    intersectionObserver.observe(root)
    // 深链接直达本演示时立即准备模型，不依赖锚点滚动与观察器的触发时序。
    if (window.location.hash === '#plants-animals') {
      window.setTimeout(() => {
        if (!disposed) {
          visible = true
          void loadPlants()
        }
      }, 0)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(matrix)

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
      intersectionObserver.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      motionQuery.removeEventListener('change', onMotionChange)
      for (const cell of cells) {
        cell.model.dispose()
        cell.source.dispose()
      }
      cells.length = 0
      cellsRef.current = []
      groundGeometry?.dispose()
      groundMaterial?.dispose()
      renderer?.dispose()
      if (controlsRef.current === controls) controlsRef.current = null
    }
  }, [applyPaused])

  function cellIndexAt(event: PointerEvent<HTMLCanvasElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const col = Math.max(0, Math.min(2, Math.floor(((event.clientX - bounds.left) / bounds.width) * 3)))
    const row = Math.max(0, Math.min(2, Math.floor(((event.clientY - bounds.top) / bounds.height) * 3)))
    return row * 3 + col
  }

  function onPointerDown(event: PointerEvent<HTMLCanvasElement>) {
    const cellIndex = cellIndexAt(event)
    const cell = cellsRef.current[cellIndex]
    if (!cell) return
    selectedCellRef.current = cellIndex
    dragRef.current = {
      pointerId: event.pointerId,
      cellIndex,
      startX: event.clientX,
      startY: event.clientY,
      startAngle: cell.manualAngle,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: PointerEvent<HTMLCanvasElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const cell = cellsRef.current[drag.cellIndex]
    if (!cell) return
    const deltaX = event.clientX - drag.startX
    const deltaY = event.clientY - drag.startY
    cell.manualAngle = drag.startAngle + deltaX * 0.009 + deltaY * 0.003
    controlsRef.current?.draw()
  }

  function endDrag(event: PointerEvent<HTMLCanvasElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    const cell = cellsRef.current[selectedCellRef.current]
    if (!cell) return
    event.preventDefault()
    cell.manualAngle += event.key === 'ArrowLeft' ? -0.16 : 0.16
    controlsRef.current?.draw()
  }

  const title = pick('Interactive Plant Models', '交互式植物模型', lang)
  const statusText =
    status === 'idle'
      ? pick('Models load near this section', '将在接近此区域时生成植物模型', lang)
      : status === 'loading'
        ? pick(`Growing plants ${loadedCount} / ${plantModels.length}`, `正在生成植物 ${loadedCount} / ${plantModels.length}`, lang)
        : status === 'error'
          ? pick('WebGL is unavailable. The research description and static cover remain available.', '当前浏览器无法启动 WebGL，仍可查看研究介绍与静态封面。', lang)
          : pick('9 live procedural models', '9 株实时程序化模型', lang)

  return (
    <section
      ref={rootRef}
      className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-5"
      aria-labelledby="plant-model-matrix-title"
      data-demo-status={status}
      data-loaded-models={loadedCount}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent/70">
            Procedural botany · 3 × 3
          </p>
          <h3 id="plant-model-matrix-title" className="mt-1 font-serif text-lg font-semibold text-slate-900">
            {title}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            {pick(
              'Drag a plant to inspect it. Rotation and wind pause offscreen.',
              '拖拽单株植物查看不同角度，旋转与风动会在离开页面区域后暂停。',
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
          {paused ? pick('Resume rotation', '继续旋转', lang) : pick('Pause rotation', '暂停旋转', lang)}
        </button>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-100 pb-1">
        <div ref={matrixRef} className="relative min-w-[672px] overflow-hidden bg-slate-50">
          <div className="grid grid-cols-3">
            {plantModels.map((plant, index) => (
              <div
                key={plant.species}
                className="relative aspect-square border-b border-r border-slate-200/70 bg-gradient-to-b from-white to-slate-50 last:border-r-0 [&:nth-child(3n)]:border-r-0 [&:nth-last-child(-n+3)]:border-b-0"
              >
                <span className="absolute left-3 top-2.5 z-20 text-[10px] font-semibold tabular-nums text-slate-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="pointer-events-none absolute inset-x-2 bottom-3 z-20 text-center">
                  <p className="text-xs font-semibold text-slate-800">{pick(plant.name, plant.nameZh, lang)}</p>
                  {lang === 'zh' && <p className="mt-0.5 text-[10px] text-slate-400">{plant.name}</p>}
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
              'Nine interactive 3D plants. Drag a plant or use the left and right arrow keys to rotate it.',
              '九株可交互三维植物。拖拽植物，或使用左右方向键旋转当前植物。',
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
                className={`rounded-full border px-3 py-1 text-[11px] shadow-sm backdrop-blur ${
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
        <span>{status === 'ready' ? statusText : pick('Real-time geometry and textures', '实时生成植物几何与纹理', lang)}</span>
        <a
          href="https://github.com/SamG-Coder/ProcThreeTree/blob/main/LICENSE"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 self-start transition-colors hover:text-accent sm:self-auto"
        >
          {pick('Procedural models by TreeGen Studio · MIT', '程序化模型：TreeGen Studio · MIT', lang)}
          <ExternalLink size={11} />
        </a>
      </div>
    </section>
  )
}

function createPlantCell(
  THREE: typeof import('three'),
  treeGen: typeof import('threejs-tree-gen'),
  spec: PlantModelSpec,
  index: number,
  groundGeometry: THREE.CircleGeometry,
  groundMaterial: THREE.MeshBasicMaterial
): PlantCell {
  const source = new treeGen.ThreeJSTreeGen({
    species: spec.species,
    seed: spec.seed,
    height: spec.height,
    detail: 'balanced',
    resolution: 128,
    density: 0.35,
    curveRes: 0.5,
    ringRes: 0.5,
  })
  const model = treeGen.createMeshLOD(source, 0.45)
  const bounds = new THREE.Box3().setFromObject(model)
  const size = bounds.getSize(new THREE.Vector3())
  const center = bounds.getCenter(new THREE.Vector3())
  model.position.set(-center.x, 0, -center.z)

  const scene = new THREE.Scene()
  scene.add(new THREE.HemisphereLight(0xe8f2ff, 0x71805b, 2.25))
  const sunlight = new THREE.DirectionalLight(0xfff2d8, 3.1)
  sunlight.position.set(4, 7, 5)
  scene.add(sunlight)
  const fill = new THREE.DirectionalLight(0xd7e8ff, 0.75)
  fill.position.set(-4, 3, -3)
  scene.add(fill)

  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  const groundScale = Math.max(0.75, Math.min(size.x, size.z) * 0.48)
  ground.position.y = -0.025
  ground.rotation.x = -Math.PI / 2
  ground.scale.set(groundScale, groundScale * 0.72, 1)
  scene.add(ground)
  scene.add(model)

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  const fitSize = Math.max(size.y, Math.hypot(size.x, size.z))
  const distance = (fitSize / (2 * Math.tan((32 * Math.PI) / 360))) * 1.25
  const targetY = size.y * 0.46
  camera.position.set(distance * 0.5, targetY + distance * 0.16, distance)
  camera.lookAt(0, targetY, 0)

  return {
    source,
    model,
    scene,
    camera,
    autoAngle: index * 0.48,
    manualAngle: 0,
    rotationSpeed: spec.rotationSpeed,
  }
}
