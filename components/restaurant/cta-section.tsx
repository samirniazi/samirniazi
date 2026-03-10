import Link from "next/link"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="py-16 bg-background relative overflow-hidden">
      {/* Mountain Illustration Background */}
      <div className="absolute inset-0 opacity-10">
        <svg
          viewBox="0 0 1440 320"
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            fill="currentColor"
            className="text-primary"
            d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,154.7C840,149,960,171,1080,176C1200,181,1320,171,1380,165.3L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          />
          <path
            fill="currentColor"
            className="text-muted"
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,208C672,213,768,203,864,186.7C960,171,1056,149,1152,149.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground uppercase tracking-wider mb-4">
            Ready to Join Us?
          </h2>
          <p className="text-muted-foreground mb-8">
            Reserve your table and experience the warmth of Alibaba Kabob House. 
            {"We can't wait to welcome you."}
          </p>
          <Button size="lg" className="gap-2 bg-accent hover:bg-accent/90 text-accent-foreground uppercase tracking-wider" asChild>
            <Link href="/reserve">
              <Calendar className="h-5 w-5" />
              Book a Table
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
