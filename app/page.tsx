import HeroSection from '@/components/home/HeroSection'
import ResearchPreview from '@/components/home/ResearchPreview'
import StatsBar from '@/components/home/StatsBar'
import PaperHighlights from '@/components/home/PaperHighlights'
import LatestNews from '@/components/home/LatestNews'
import StartupHighlight from '@/components/home/StartupHighlight'
import GithubContributions from '@/components/home/GithubContributions'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* 主题研究（研究方向）紧跟自我介绍之后 */}
      <ResearchPreview />
      <StatsBar />
      <PaperHighlights />
      <LatestNews />
      <StartupHighlight />
      <GithubContributions />
    </>
  )
}
