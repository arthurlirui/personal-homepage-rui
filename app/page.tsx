import HeroSection from '@/components/home/HeroSection'
import ResearchPreview from '@/components/home/ResearchPreview'
import DemoMatrix from '@/components/home/DemoMatrix'
// StatsBar 已暂时隐藏（数据统计条），需要时取消下一行注释即可恢复
// import StatsBar from '@/components/home/StatsBar'
import PaperHighlights from '@/components/home/PaperHighlights'
import StudentSection from '@/components/home/StudentSection'
import LatestNews from '@/components/home/LatestNews'
import StartupHighlight from '@/components/home/StartupHighlight'
import GithubContributions from '@/components/home/GithubContributions'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* 主题研究（研究方向）紧跟自我介绍之后 */}
      <ResearchPreview />
      {/* 创业项目演示矩阵：小窗口实时预览三个站点 */}
      <DemoMatrix />
      {/* StatsBar 数据统计条（暂时隐藏，需要时取消注释即可恢复）
      <StatsBar />
      */}
      <PaperHighlights />
      {/* 指导博士生：学生卡片 + 第一作者中稿论文 */}
      <StudentSection />
      <LatestNews />
      <StartupHighlight />
      <GithubContributions />
    </>
  )
}
