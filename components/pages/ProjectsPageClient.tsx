'use client'

import { projects } from '@/data/projects'
import type { ProjectCategory } from '@/data/projects'
import { useLang } from '@/components/context/LanguageContext'
import { ui } from '@/data/i18n'
import { SectionTitle, Badge, LinkButton } from '@/components/ui'
import ClickToPlayVideo from '@/components/ui/ClickToPlayVideo'
import ScrollReveal from '@/components/layout/ScrollReveal'
import { FolderKanban, ExternalLink, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const categoryOrder: ProjectCategory[] = ['research', 'independent']

export default function ProjectsPageClient() {
  const { lang } = useLang()
  const t = ui(lang)
  const visibleProjects = projects.filter((p) => !p.hidden)
  const sorted = [...visibleProjects].sort((a, b) => b.date.localeCompare(a.date))
  const groups = categoryOrder
    .map((category) => ({
      category,
      items: sorted.filter((p) => (p.category ?? 'research') === category),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <div className="section-container">
      <SectionTitle subtitle={t.projectsPage.subtitle(visibleProjects.length)}>
        {t.projectsPage.title}
      </SectionTitle>

      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.category}>
            <h2 className="mb-4 flex items-center gap-2.5 font-serif text-xl font-semibold text-slate-900">
              <span
                className={`h-5 w-1 rounded-full ${
                  group.category === 'independent' ? 'bg-emerald-500' : 'bg-accent'
                }`}
              />
              {t.projectsPage.categories[group.category]}
            </h2>

            <div className="space-y-5">
              {group.items.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 0.06}>
                  <article className="card p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-subtle text-accent flex items-center justify-center">
                        <FolderKanban size={22} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <h3 className="font-serif text-lg font-bold text-slate-900">{p.title}</h3>
                          <span className="text-xs text-slate-400">{p.date}</span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                          <p className="text-sm text-accent font-medium">{p.summary}</p>
                          {p.detailUrl && (
                            <Link
                              href={p.detailUrl}
                              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                            >
                              {t.projectsPage.viewProjectPage} <ArrowRight size={14} />
                            </Link>
                          )}
                        </div>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{p.description}</p>

                        {p.highlights && p.highlights.length > 0 && (
                          <ul className="mt-4 space-y-1.5">
                            {p.highlights.map((h) => (
                              <li key={h} className="text-sm text-slate-600 flex items-start gap-2">
                                <span className="text-accent mt-0.5">▸</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {p.demoVideos && p.demoVideos.length > 0 && (
                          <div className="mt-5 max-w-2xl space-y-5">
                            {p.demoVideos.map((m) => (
                              <ClickToPlayVideo key={m.src} media={m} />
                            ))}
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.tags.map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {p.externalUrl && (
                          <div className="mt-4">
                            <a
                              href={p.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-light transition-colors"
                            >
                              {t.projectsPage.visitProject} <ExternalLink size={14} />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 flex gap-6">
        <LinkButton href="/publications">{t.experiencePage.viewPubs}</LinkButton>
        <LinkButton href="/experience">{t.startupPage.viewFullCv}</LinkButton>
      </div>
    </div>
  )
}
