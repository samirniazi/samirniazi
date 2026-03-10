"use client"

import Link from "next/link"
import { Calendar, ShoppingBag, Utensils, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-3 lg:hidden z-50">
      <div className="flex gap-2 overflow-x-auto">
        <Button size="sm" className="gap-2 shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
          <Link href="/reserve">
            <Calendar className="h-4 w-4" />
            Book a Table
          </Link>
        </Button>
        <Button variant="outline" size="sm" className="gap-2 shrink-0" asChild>
          <Link href="/order">
            <ShoppingBag className="h-4 w-4" />
            Order
          </Link>
        </Button>
        <Button variant="outline" size="sm" className="gap-2 shrink-0" asChild>
          <Link href="/menu">
            <Utensils className="h-4 w-4" />
            Menu
          </Link>
        </Button>
        <Button variant="outline" size="sm" className="gap-2 shrink-0">
          <Users className="h-4 w-4" />
          Catering
        </Button>
      </div>
    </div>
  )
}
