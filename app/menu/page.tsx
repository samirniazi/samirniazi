import { MenuHero } from "@/components/menu/menu-hero"
import { MenuNavigation } from "@/components/menu/menu-navigation"
import { ChefPicks } from "@/components/menu/chef-picks"
import { MenuSection } from "@/components/menu/menu-section"
import { MenuCTA } from "@/components/menu/menu-cta"
import { Header } from "@/components/restaurant/header"
import { Footer } from "@/components/restaurant/footer"
import { StickyBottomBar } from "@/components/restaurant/sticky-bottom-bar"
import { menuCategories } from "@/lib/menu-data"

export const metadata = {
  title: "Menu | Alibaba Kabob House",
  description: "Explore our authentic Afghan cuisine featuring traditional kabobs, Qabuli Pallow, and handcrafted appetizers. Fresh ingredients and time-honored recipes.",
}

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pb-20 lg:pb-0">
        <MenuHero />
        
        <MenuNavigation categories={menuCategories} />
        
        <ChefPicks />
        
        <div className="container mx-auto px-4 py-8">
          {menuCategories.map((category) => (
            <MenuSection key={category.id} category={category} />
          ))}
        </div>
        
        <MenuCTA />
      </main>
      
      <Footer />
      <StickyBottomBar />
    </div>
  )
}
