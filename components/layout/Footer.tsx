'use client'

import { profile } from '@/data/profile'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { Code, GraduationCap, Mail, Link as LinkIcon } from 'lucide-react'
import Image from 'next/image'

export default function Footer() {
  const { lang } = useLang()
  const t = ui(lang)
  const name = lang === 'zh' ? profile.nameZh : profile.name
  const affiliation = pick(profile.affiliation, profile.affiliationZh, lang)
  // 按 icon 字段查找，避免 socials 数组顺序调整后链接静默指错
  const socialHref = (icon: string) =>
    profile.socials.find((s) => s.icon === icon)?.href ?? '#'

  return (
    <footer className="border-t border-slate-200 bg-surface-muted">
      <div className="max-w-[880px] mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-serif font-semibold text-slate-800">{name}</p>
            <p className="text-sm text-slate-500 mt-1">{affiliation}</p>
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${profile.email}`} className="text-slate-400 hover:text-accent transition-colors" aria-label="Email">
              <Mail size={18} />
            </a>
            <a href={socialHref('graduation-cap')} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-colors" aria-label="Google Scholar">
              <GraduationCap size={18} />
            </a>
            <a href={socialHref('github')} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-colors" aria-label="GitHub">
              <Code size={18} />
            </a>
            <a href={socialHref('linkedin')} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-colors" aria-label="LinkedIn">
              <LinkIcon size={18} />
            </a>
          </div>
        </div>
        <div className="mt-6 flex items-end justify-center gap-3">
          {/* 年份依赖客户端时钟，跨年瞬间与 SSR 输出可能不一致 */}
          <p className="text-xs text-slate-400 text-center flex-1" suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}. {t.footer.builtWith}
          </p>
          {/* INTJ 紫老头彩蛋 —— 低调放在版权旁边 */}
          <a
            href="https://www.16personalities.com/intj-personality"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative shrink-0 opacity-40 hover:opacity-100 transition-opacity duration-300"
            aria-label="INTJ · The Architect"
            title="INTJ · The Architect"
          >
            <Image
              src="/intj.png"
              alt="INTJ 紫老头"
              width={36}
              height={36}
              className="grayscale group-hover:grayscale-0 transition-all duration-300"
            />
            <span className="pointer-events-none absolute -top-7 right-0 whitespace-nowrap rounded bg-[#4a3f6b] px-2 py-0.5 text-[10px] font-medium tracking-wide text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              INTJ · Architect
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
