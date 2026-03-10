"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import type { MenuCategory, DietaryLabel } from "@/lib/menu-data"

interface MenuSectionProps {
  category: MenuCategory
}

const dietaryLabels: Record<DietaryLabel, { label: string; className: string }> = {
  GF: { label: "GF", className: "bg-green-100 text-green-800 border-green-200" },
  V: { label: "V", className: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  VG: { label: "VG", className: "bg-lime-100 text-lime-800 border-lime-200" },
  Spicy: { label: "Spicy", className: "bg-red-100 text-red-800 border-red-200" },
}

export function MenuSection({ category }: MenuSectionProps) {
  return (
    <section id={category.id} className="py-8 scroll-mt-36">
      <div className="mb-6">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
          {category.name}
        </h2>
        {category.description && (
          <p className="text-muted-foreground">
            {category.description}
          </p>
        )}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {category.items.map((item) => (
          <Card 
            key={item.id} 
            className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <CardContent className="p-0">
              <div className="flex">
                {item.image && (
                  <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {item.name}
                    </h3>
                    <span className="text-lg font-semibold text-primary shrink-0">
                      {typeof item.price === "number" ? `$${item.price.toFixed(2)}` : item.price}
                    </span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.dietary?.map((label) => (
                      <Badge
                        key={label}
                        variant="outline"
                        className={`text-xs ${dietaryLabels[label].className}`}
                      >
                        {dietaryLabels[label].label}
                      </Badge>
                    ))}
                    {item.calories && (
                      <span className="text-xs text-muted-foreground">
                        {item.calories} cal
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
