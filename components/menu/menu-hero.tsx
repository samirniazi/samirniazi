"use client"

import Image from "next/image"

export function MenuHero() {
  return (
    <section className="relative h-[300px] md:h-[400px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80"
        alt="Restaurant dining atmosphere"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
          Our Menu
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl text-pretty">
          Authentic Afghan cuisine featuring traditional kabobs, aromatic rice dishes, 
          and time-honored family recipes
        </p>
      </div>
    </section>
  )
}
