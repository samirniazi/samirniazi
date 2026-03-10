import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, ShoppingBag, Info } from "lucide-react"

const locations = [
  {
    id: 1,
    city: "Pittsburg",
    address: "3788 Railroad Ave, Pittsburg, CA 94565",
    phone: "(925) 635-3228",
    hours: "11am-10pm Daily",
    image: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80",
    isMain: true,
  },
  {
    id: 2,
    city: "Concord",
    address: "Coming Soon",
    phone: "",
    hours: "Opening 2026",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    isMain: false,
  },
  {
    id: 3,
    city: "Walnut Creek",
    address: "Coming Soon",
    phone: "",
    hours: "Opening 2026",
    image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80",
    isMain: false,
  },
]

export function LocationCards() {
  return (
    <section id="locations" className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground uppercase tracking-wider text-center mb-8">
          Nearby Locations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <Card key={location.id} className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-48">
                <Image
                  src={location.image}
                  alt={`Alibaba Kabob House ${location.city}`}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-xl font-bold text-foreground uppercase tracking-wider mb-4">
                  {location.city}
                </h3>
                
                <div className="space-y-2 text-sm text-muted-foreground mb-6">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <span>{location.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <a href={`tel:${location.phone}`} className="hover:text-primary transition-colors">
                      {location.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{location.hours}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2 flex-1">
                    <ShoppingBag className="h-4 w-4" />
                    Order
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 flex-1">
                    <Info className="h-4 w-4" />
                    More Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
