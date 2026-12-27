import ScrollReveal from '@/components/layout/ScrollReveal'
import ProjectShowcaseCard from '@/components/research/ProjectShowcaseCard'
import type { Showcase } from '@/data/showcase'

// 宽桌面四列，平板两列，手机单列；高度样式也作用于 reveal 包装层。
export default function ProjectShowcaseGrid({
  items,
  className = '',
}: {
  items: Showcase[]
  className?: string
}) {
  return (
    <div className={`grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 ${className}`}>
      {items.map((item, i) => (
        <ScrollReveal key={item.id} delay={(i % 4) * 0.04} className="h-full">
          <ProjectShowcaseCard showcase={item} />
        </ScrollReveal>
      ))}
    </div>
  )
}
