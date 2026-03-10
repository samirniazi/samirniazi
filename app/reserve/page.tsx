import { Metadata } from "next"
import { Header } from "@/components/restaurant/header"
import { Footer } from "@/components/restaurant/footer"
import { ReservationForm } from "@/components/reserve/reservation-form"

export const metadata: Metadata = {
  title: "Reserve a Table | Alibaba Kabob House",
  description: "Book a table at Alibaba Kabob House in Pittsburg, CA. Make a reservation for your next dining experience.",
}

export default function ReservePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Banner */}
        <div className="relative h-56 md:h-72 bg-primary overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/60 to-primary/40" />
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center animate-fade-in-up">
              <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mb-3">
                Alibaba Kabob House
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary-foreground mb-3">
                Reserve a Table
              </h1>
              <p className="text-primary-foreground/80 text-lg">
                Create memories over a delicious meal
              </p>
            </div>
          </div>
        </div>

        {/* Reservation Form */}
        <div className="container mx-auto px-4 py-12 -mt-8 relative z-10">
          <ReservationForm />
        </div>
      </main>
      <Footer />
    </div>
  )
}
