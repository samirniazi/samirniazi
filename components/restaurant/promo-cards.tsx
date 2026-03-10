import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const promos = [
  {
    id: 1,
    title: "Happy Hour",
    description: "Your spot for the next catch-up. Delicious food + drinks starting at only $3.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    cta: "Learn More",
    href: "/menu#drinks",
  },
  {
    id: 2,
    title: "Catering",
    description: "Whether it's a corporate event or family gathering, we've got you covered with delicious options.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800&q=80",
    cta: "Learn More",
    href: "/#catering",
  },
  {
    id: 3,
    title: "Large Party Reservations",
    description: "Planning a celebration? Book a table for your group and enjoy a memorable dining experience.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    cta: "Reserve Now",
    href: "/reserve",
  },
]

export function PromoCards() {
  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map((promo) => (
            <Card key={promo.id} className="overflow-hidden border-0 shadow-lg">
              <div className="relative h-48 md:h-56">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="font-serif text-lg font-bold uppercase tracking-wider text-foreground mb-2">
                  {promo.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {promo.description}
                </p>
                <Button variant="outline" size="sm" className="uppercase tracking-wider" asChild>
                  <Link href={promo.href}>
                    {promo.cta}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
