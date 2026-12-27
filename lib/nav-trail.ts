// 站内访问轨迹（sessionStorage，按标签页隔离）：
// 维护与浏览器历史栈对齐的站内页面序列，用于「返回来源页」类链接判断用户从哪进入。
// 仅记录站内 path + search + hash；全新打开（地址栏、外部链接、新标签页）会清空轨迹。

const STORAGE_KEY = 'site-nav-trail'
const MAX_ENTRIES = 50

interface TrailState {
  entries: string[]
  index: number
}

let initialized = false

function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

function emptyState(): TrailState {
  return { entries: [], index: -1 }
}

function readState(): TrailState {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyState()
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return emptyState()
    const { entries, index } = parsed as { entries?: unknown; index?: unknown }
    if (!Array.isArray(entries) || typeof index !== 'number') return emptyState()
    const valid = entries.filter(
      (entry): entry is string => typeof entry === 'string' && entry.startsWith('/') && !entry.startsWith('//')
    )
    if (valid.length !== entries.length || valid.length === 0) return emptyState()
    const safeIndex = Math.min(Math.max(index, 0), valid.length - 1)
    return { entries: valid, index: safeIndex }
  } catch {
    return emptyState()
  }
}

function writeState(state: TrailState) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // 隐私模式等场景写入失败，退回链接会走默认兜底地址
  }
}

function ensureInitialized() {
  if (!isBrowser() || initialized) return
  initialized = true
  try {
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    // 全新进入没有站内上一页，清空旧轨迹；
    // reload / back_forward 保留轨迹，刷新后仍能返回来源页。
    if (nav?.type === 'navigate') {
      window.sessionStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    // 忽略
  }
}

/** 当前页面的站内 URL（含查询串与 hash）。 */
export function currentUrl(): string {
  return window.location.pathname + window.location.search + window.location.hash
}

/**
 * 同步站点访问轨迹。
 * push：点击站内链接产生的新页面，截断前进分支后追加；
 * traverse：浏览器前进/后退，移动指针到匹配的历史条目。
 */
export function syncTrail(url: string, mode: 'push' | 'traverse' = 'push') {
  if (!isBrowser() || !url.startsWith('/') || url.startsWith('//')) return
  ensureInitialized()
  const state = readState()

  if (state.entries[state.index] === url) return

  if (mode === 'traverse') {
    if (state.index > 0 && state.entries[state.index - 1] === url) {
      writeState({ ...state, index: state.index - 1 })
      return
    }
    if (state.index + 1 < state.entries.length && state.entries[state.index + 1] === url) {
      writeState({ ...state, index: state.index + 1 })
      return
    }
    // 相邻条目匹配不到（例如 hash 锚点跳转）时按新页面处理
  }

  const entries = state.entries.slice(0, state.index + 1)
  entries.push(url)
  if (entries.length > MAX_ENTRIES) entries.splice(0, entries.length - MAX_ENTRIES)
  writeState({ entries, index: entries.length - 1 })
}

/** 获取当前页面的站内来源页；没有站内来源（直接进入等）时返回 null。 */
export function getPreviousUrl(url: string): string | null {
  if (!isBrowser()) return null
  ensureInitialized()
  const state = readState()
  if (state.entries.length === 0) return null

  // 页面组件的 layout effect 可能早于 NavTrail 的 push 同步：
  // 此时指针还停在来源页上，直接取当前指针条目即可。
  if (state.entries[state.index] !== url) {
    return state.entries[state.index] ?? null
  }
  return state.index > 0 ? state.entries[state.index - 1] ?? null : null
}

// 模块加载时即注册 popstate（早于 Next AppRouter 的 useEffect 监听）：
// 浏览器前进/后退先同步轨迹指针，避免路由 effect 把历史回退误判成新页面 push。
if (isBrowser()) {
  const flag = '__siteNavTrailPopstate'
  const globalWindow = window as unknown as Record<string, unknown>
  if (!globalWindow[flag]) {
    globalWindow[flag] = true
    window.addEventListener('popstate', () => syncTrail(currentUrl(), 'traverse'))
  }
}
