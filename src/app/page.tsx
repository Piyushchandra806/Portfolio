import { HeroSection } from "@/components/HeroSection"
import { PageTransition } from "@/components/PageTransition"
import { HomePortfolioSections } from "@/components/home/HomePortfolioSections"

export default function HomePage() {
  return (
    <PageTransition>
      <div id="home">
        <HeroSection />
        <HomePortfolioSections />
      </div>
    </PageTransition>
  )
}
