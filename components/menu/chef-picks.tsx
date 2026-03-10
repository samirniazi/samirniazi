"use client"

import Image from "next/image"
import { Star } from "lucide-react"
import { chefPicks } from "@/lib/menu-data"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ChefPicks() {
  return (
    <section className="bg-muted py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3 mb-8">
          <Star className="h-6 w-6 text-accent fill-accent" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            {"Chef's Picks"}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {chefPicks.map((item) => (
            <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="relative aspect-[4/3] overflow-hidden">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground">No image</span>
                  </div>
                )}
                <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                  {"Chef's Pick"}
                </Badge>
              </div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-serif text-lg font-bold text-foreground">
                    {item.name}
                  </h3>
                  <span className="text-lg font-semibold text-primary shrink-0">
                    {typeof item.price === "number" ? `$${item.price.toFixed(2)}` : item.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {item.description}
                </p>
                {item.calories && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {item.calories} cal
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
