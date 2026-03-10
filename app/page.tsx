import { Header } from "@/components/restaurant/header"
import { HeroSection } from "@/components/restaurant/hero-section"
import { MapSection } from "@/components/restaurant/map-section"
import { PromoCards } from "@/components/restaurant/promo-cards"
import { BrandStatement } from "@/components/restaurant/brand-statement"
import { LocationCards } from "@/components/restaurant/location-cards"
import { CTASection } from "@/components/restaurant/cta-section"
import { Footer } from "@/components/restaurant/footer"
import { StickyBottomBar } from "@/components/restaurant/sticky-bottom-bar"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pb-20 lg:pb-0">
        <HeroSection />
        <MapSection />
        <PromoCards />
        <BrandStatement />
        <LocationCards />
        <CTASection />
      </main>
      
      <Footer />
      <StickyBottomBar />
    </div>
  )
}
