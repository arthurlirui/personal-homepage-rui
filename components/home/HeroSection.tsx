'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '@/data/profile'
import { useLang, pick } from '@/components/context/LanguageContext'
import { Mail, FileText, User } from 'lucide-react'
import { ScholarIcon, GitHubIcon, LinkedInIcon, OrcidIcon, OpenReviewIcon } from '@/components/ui/BrandIcons'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  mail: Mail,
  'graduation-cap': ScholarIcon,
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  orcid: OrcidIcon,
  openreview: OpenReviewIcon,
  'file-text': FileText,
}

const bioEn = `Dr. Rui Li is currently an Assistant Researcher in the Department of Broadband Communication at Pengcheng National Laboratory (PCNL) in Shenzhen, where he also serves as a Ph.D. advisor. His research spans computer graphics, computer vision, and wireless communications, with a focus on high-speed 3D reconstruction, computational imaging, differentiable rendering, and real-time systems. He received his Ph.D. in Electrical and Computer Engineering from King Abdullah University of Science and Technology (KAUST) in late 2023, advised by Prof. Wolfgang Heidrich. He also holds a Master's degree from the University of Science and Technology of China (USTC) and a Bachelor's degree from Xidian University. He has collaborated with HKUST, DJI, Sadeem, and SONY, and his work has been published in leading venues including SIGGRAPH, SIGGRAPH Asia, ACM Transactions on Graphics, CVPR, ECCV, ICCV, and AAAI.

Beyond his academic work, Dr. Li is strongly interested in translating high-level theory into practical engineering and in exploring the long-term intersection of LLMs, autonomous agents, and physically grounded interactive systems. His broader vision is to help bridge digital intelligence and the physical world, an ambition that spans next-generation gaming, physical simulation, and robotics and that he hopes to pursue through both research and entrepreneurial exploration.`

const bioZh = `李睿博士现任鹏城国家实验室（PCNL）宽带通信部助理研究员，同时担任博士生导师。他的研究方向涵盖计算机图形学、计算机视觉与无线通信，聚焦高速三维重建、计算成像、可微渲染与实时系统。2023 年底于阿卜杜拉国王科技大学（KAUST）电子与计算机工程系获得博士学位，师从 Wolfgang Heidrich 教授。他先后在中国科学技术大学（USTC）获硕士学位，在西安电子科技大学获学士学位。曾与香港科技大学、大疆创新（DJI）、Sadeem、索尼（SONY）等机构合作，研究成果发表于 SIGGRAPH、SIGGRAPH Asia、ACM Transactions on Graphics（TOG）、CVPR、ECCV、ICCV 与 AAAI 等旗舰会议和期刊。

在学术研究之外，李睿博士热衷于将前沿理论转化为工程实践，并长期关注大语言模型（LLMs）、自主智能体与物理世界锚定的交互系统之间的交叉方向。他希望在更广阔的层面上推动数字智能与物理世界的连接，这一愿景涵盖下一代游戏、物理仿真与机器人，他期待通过学术研究与创业探索两条路径去实现。`

export default function HeroSection() {
  const { lang } = useLang()
  const title = pick(profile.title, profile.titleZh, lang)
  const affiliation = pick(profile.affiliation, profile.affiliationZh, lang)
  const resumeHref = lang === 'zh' ? profile.resumeZh : profile.resumeEn
  const bio = lang === 'zh' ? bioZh : bioEn

  // Parallax for the decorative background blobs — they drift slower than
  // the foreground as the user scrolls past the hero.
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, 140])
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -100])

  // Staggered entrance for the hero text block.
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
  }
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  return (
    <section ref={sectionRef} className="relative pt-24 pb-16 md:pt-32 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <motion.div
          style={{ y: blob1Y }}
          className="absolute top-20 left-1/4 w-72 h-72 bg-accent-subtle/40 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: blob2Y }}
          className="absolute bottom-10 right-1/4 w-96 h-96 bg-slate-100 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-[1100px] mx-auto px-6">
        {/* Avatar + name + title */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          <motion.div
            variants={item}
            className="w-28 h-28 md:w-32 md:h-32 mx-auto mb-6 rounded-full bg-accent-subtle border-4 border-white shadow-lg flex items-center justify-center overflow-hidden"
          >
            <img src={profile.avatar} alt={profile.name} className="w-full h-full rounded-full object-cover" />
          </motion.div>

          {/* Name always shows both Rui Li and 李睿 */}
          <motion.h1
            variants={item}
            className="text-3xl md:text-4xl font-serif font-bold text-slate-900"
          >
            {profile.name} <span className="text-accent">·</span> {profile.nameZh}
          </motion.h1>
          <motion.p variants={item} className="mt-2 text-lg md:text-xl text-slate-600 font-medium">
            {title}
          </motion.p>
          <motion.p variants={item} className="mt-1 text-slate-500">
            {affiliation}
          </motion.p>
        </motion.div>

        {/* Social links — 独立动画元素（不在 variants 父级作用域内），自带 initial/animate */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
          className="mt-6 flex flex-wrap items-center justify-center gap-4"
        >
          {profile.socials.map((s) => {
            const Icon = iconMap[s.icon] ?? Mail
            const isExternal = s.href.startsWith('http') || s.href.startsWith('mailto')
            const label = pick(s.labelEn, s.label, lang)
            const href = s.icon === 'file-text' ? resumeHref : s.href
            return (
              <a
                key={s.label}
                href={href}
                {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-accent transition-colors"
              >
                <Icon size={16} /> {label}
              </a>
            )
          })}
        </motion.div>

        {/* About / self-introduction card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="mt-8 card p-6 md:p-8 text-left"
        >
          <div className="flex items-center gap-2 mb-4">
            <User size={20} className="text-accent" />
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-slate-900">
              {lang === 'zh' ? '关于' : 'About'}
            </h2>
          </div>
          <div className="space-y-4 text-slate-700 leading-relaxed text-sm md:text-[15px]">
            {bio.split('\n\n').map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  )
}
