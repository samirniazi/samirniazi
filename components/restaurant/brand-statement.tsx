import Image from "next/image"

export function BrandStatement() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=80"
          alt="Cozy restaurant atmosphere"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wide mb-6 text-balance">
            For Every Moment
          </h2>
          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            {"We're here for every moment — big celebrations, little catch-ups, and everything in between. Because no matter the occasion, it's always better when we're together."}
          </p>
        </div>
      </div>

      {/* Scrolling Banner */}
      <div className="absolute bottom-0 left-0 right-0 bg-primary py-3 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-serif text-sm md:text-base uppercase tracking-widest text-primary-foreground mx-8"
            >
              Eats, Drinks & Good Times. &nbsp;&nbsp;•&nbsp;&nbsp; Eats, Drinks & Good Times.
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
