'use client'

import Link from 'next/link'
import { students } from '@/data/students'
import { publications, pubLevels } from '@/data/publications'
import { useLang, pick } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, Badge, LevelBadge } from '@/components/ui'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { GraduationCap, ArrowRight } from 'lucide-react'

export default function StudentSection() {
  const { lang } = useLang()
  const t = ui(lang)

  return (
    <section className="section-container section-compact">
      <SectionTitle compact subtitle={t.students.subtitle}>
        {t.students.title}
      </SectionTitle>

      <div className="grid md:grid-cols-2 gap-5">
        {students.map((student, i) => (
          <ScrollReveal key={student.id} delay={i * 0.1}>
            <article className="card p-6 h-full flex flex-col">
              {/* 学生信息 */}
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 shrink-0 rounded-lg bg-accent-subtle text-accent flex items-center justify-center">
                  <GraduationCap size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif font-semibold text-slate-900 leading-snug">
                    {student.name}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {pick(student.university, student.universityZh, lang)} · {t.students.enrolled(student.since)}
                  </p>
                </div>
              </div>

              {/* 第一作者中稿论文 */}
              <div className="mt-5 flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                  {t.students.firstAuthorPubs}
                </p>
                <ul className="space-y-3">
                  {student.firstAuthorPubIds
                    .map((id) => publications.find((p) => p.id === id))
                    .filter((p): p is NonNullable<typeof p> => Boolean(p))
                    .sort((a, b) => b.year - a.year)
                    .map((pub) => (
                      <li key={pub.id}>
                        <Link
                          href={`/publications/${pub.id}`}
                          className="group block rounded-lg border border-slate-100 hover:border-accent/40 p-3 transition-colors"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="accent">{pub.venueShort}</Badge>
                            <span className="text-xs text-slate-400">{pub.year}</span>
                            {pubLevels(pub).map((lv) => (
                              <LevelBadge key={lv.label} kind={lv.kind} label={lv.label} />
                            ))}
                          </div>
                          <p className="mt-1.5 text-sm text-slate-700 group-hover:text-accent transition-colors leading-snug">
                            {pub.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* 论文精选页入口 */}
      <div className="mt-6">
        <Link
          href="/publications"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors group"
        >
          {t.students.viewAllPubs}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
