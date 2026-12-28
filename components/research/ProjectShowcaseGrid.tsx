import ScrollReveal from '@/components/layout/ScrollReveal'
import ProjectShowcaseCard from '@/components/research/ProjectShowcaseCard'
import type { Showcase } from '@/data/showcase'

// 平板两列，手机单列；宽桌面默认四列，密集浏览时无需重复配置卡片网格。
const columnClasses: Record<3 | 4, string> = {
  3: 'grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
}

export default function ProjectShowcaseGrid({
  items,
  columns = 4,
  className = '',
}: {
  items: Showcase[]
  columns?: 3 | 4
  className?: string
}) {
  return (
    <div className={`grid ${columnClasses[columns]} ${className}`}>
      {items.map((item, i) => (
        <ScrollReveal key={item.id} delay={(i % columns) * 0.04} className="h-full">
          <ProjectShowcaseCard showcase={item} />
        </ScrollReveal>
      ))}
    </div>
  )
}
