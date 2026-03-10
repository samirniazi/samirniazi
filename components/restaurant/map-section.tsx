import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MapSection() {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <div className="relative rounded-lg overflow-hidden shadow-lg">
          {/* Map Placeholder - Using an embedded map style */}
          <div className="relative h-[300px] md:h-[400px] bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.5!2d-121.8847!3d38.0280!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085595da8702c55%3A0x0!2s3788+Railroad+Ave%2C+Pittsburg%2C+CA+94565!5e0!3m2!1sen!2sus!4v1635000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0"
              title="Restaurant location map"
            />
          </div>
          
          {/* Get Directions Button */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
            <Button 
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg uppercase tracking-wider"
              asChild
            >
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=3788+Railroad+Ave+Pittsburg+CA+94565"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
