'use client'

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'

export type Lang = 'en' | 'zh'

interface LanguageContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined)

const STORAGE_KEY = 'site-lang'

// —— localStorage 作为外部 store 管理语言偏好 ——
// 读写集中在此：服务端渲染用 'en'，水合后读到持久化值再切换，
// 避免 hydration mismatch；storage 事件让多标签页保持同步。
const listeners = new Set<() => void>()

function isLang(v: string | null): v is Lang {
  return v === 'en' || v === 'zh'
}

function readStore(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return isLang(saved) ? saved : 'en'
  } catch {
    return 'en'
  }
}

function writeStore(next: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // 隐私模式等场景写入失败，仅本次会话生效
  }
  for (const fn of listeners) fn()
}

function subscribe(callback: () => void) {
  listeners.add(callback)
  window.addEventListener('storage', callback)
  return () => {
    listeners.delete(callback)
    window.removeEventListener('storage', callback)
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // 服务端快照固定 'en'，客户端水合后自动切换到持久化的偏好
  const lang = useSyncExternalStore(subscribe, readStore, (): Lang => 'en')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    writeStore(next)
  }, [])

  const toggle = useCallback(() => {
    writeStore(readStore() === 'en' ? 'zh' : 'en')
  }, [])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLang must be used within a LanguageProvider')
  }
  return ctx
}

/** Pick a field by language: returns `en` or `zh` value of a bilingual pair. */
export function pick<T>(en: T, zh: T, lang: Lang): T {
  return lang === 'zh' ? zh : en
}
