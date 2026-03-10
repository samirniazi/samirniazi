import Image from "next/image"
import Link from "next/link"
import { Calendar, ShoppingBag, MapPin, Phone, Utensils, Users } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px] w-full">
        <Image
          src="/images/restaurant-interior.jpg"
          alt="Alibaba Kabob House restaurant interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Location Info Overlay */}
      <div className="container mx-auto px-4">
        <div className="relative -mt-32 md:-mt-40 pb-8">
          <div className="bg-card rounded-lg shadow-xl p-6 md:p-8">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight uppercase mb-4">
              Pittsburg, CA
            </h1>
            
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>3788 Railroad Ave, Pittsburg, CA 94565</span>
              </div>
              <a href="tel:+19256353228" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary" />
                <span>(925) 635-3228</span>
              </a>
            </div>

            {/* Hours Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-foreground mb-3">
                  Restaurant Hours
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Mon-Thu: 11am-11pm</li>
                  <li>Fri: 11am-midnight</li>
                  <li>Sat: 10am-midnight</li>
                  <li>Sun: 10am-11pm</li>
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-foreground mb-3">
                  Happy Hour
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Mon-Fri: 3pm-6pm</li>
                  <li>Sun-Thu: 9pm-11pm</li>
                </ul>
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-foreground mb-3">
                  Brunch
                </h3>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>Sat-Sun: 10am-2pm</li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <Button className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link href="/reserve">
                  <Calendar className="h-4 w-4" />
                  Book a Table
                </Link>
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <Link href="/order">
                  <ShoppingBag className="h-4 w-4" />
                  Order
                </Link>
              </Button>
              <Button variant="outline" className="gap-2" asChild>
                <Link href="/menu">
                  <Utensils className="h-4 w-4" />
                  Menu
                </Link>
              </Button>
              <Button variant="outline" className="gap-2">
                <Users className="h-4 w-4" />
                Catering
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
