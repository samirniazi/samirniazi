"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Calendar, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/menu", label: "Menu" },
    { href: "/order", label: "Order" },
    { href: "/#locations", label: "Locations" },
    { href: "/#catering", label: "Catering" },
  ]

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-tight">
            Alibaba Kabob House
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium uppercase tracking-wider transition-colors",
                isActive(link.href)
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-foreground/80 hover:text-primary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <Link href="/order">
              <ShoppingBag className="h-4 w-4" />
              Order Online
            </Link>
          </Button>
          <Button size="sm" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
            <Link href="/reserve">
              <Calendar className="h-4 w-4" />
              Reserve Table
            </Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] bg-card">
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-medium uppercase tracking-wider transition-colors",
                    isActive(link.href)
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-3 pt-6 border-t border-border">
                <Button variant="outline" className="gap-2 w-full" asChild>
                  <Link href="/order" onClick={() => setIsOpen(false)}>
                    <ShoppingBag className="h-4 w-4" />
                    Order Online
                  </Link>
                </Button>
                <Button className="gap-2 w-full bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                  <Link href="/reserve" onClick={() => setIsOpen(false)}>
                    <Calendar className="h-4 w-4" />
                    Reserve Table
                  </Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
