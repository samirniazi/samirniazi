"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { MenuCategory } from "@/lib/menu-data"

interface MenuNavigationProps {
  categories: MenuCategory[]
}

export function MenuNavigation({ categories }: MenuNavigationProps) {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.id || "")

  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map(cat => ({
        id: cat.id,
        element: document.getElementById(cat.id)
      }))

      for (const section of sections) {
        if (section.element) {
          const rect = section.element.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveCategory(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [categories])

  const scrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId)
    if (element) {
      const headerOffset = 140
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
    }
  }

  return (
    <nav className="sticky top-16 z-40 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex overflow-x-auto gap-1 py-3 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => scrollToCategory(category.id)}
              className={cn(
                "px-4 py-2 text-sm font-medium uppercase tracking-wider whitespace-nowrap transition-colors rounded-md",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
