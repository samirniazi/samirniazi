"use client"

import Link from "next/link"
import { Calendar, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MenuCTA() {
  return (
    <section className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-balance">
          Ready to Experience Afghan Cuisine?
        </h2>
        <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto text-pretty">
          Order online for pickup or delivery, or reserve a table for the full 
          Alibaba Kabob House experience.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            variant="secondary"
            className="gap-2"
            asChild
          >
            <Link href="/order">
              <ShoppingBag className="h-5 w-5" />
              Order Online
            </Link>
          </Button>
          <Button 
            size="lg"
            className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
            asChild
          >
            <Link href="/reserve">
              <Calendar className="h-5 w-5" />
              Reserve a Table
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
