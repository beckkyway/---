'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useGSAP, gsap, ScrollTrigger } from '@/lib/animations/gsap-utils'
import type { TimelineEntry } from '@/types'

const timeline: TimelineEntry[] = [
  { year: 1984, title: 'The Idea',         description: 'Dietrich Mateschitz discovers Krating Daeng energy drink in Thailand and sees an opportunity.',          country: 'Thailand' },
  { year: 1987, title: 'Red Bull is Born', description: 'Red Bull Energy Drink launches in Austria. A new product category is created.',                          country: 'Austria' },
  { year: 1992, title: 'Going Global',     description: 'Red Bull begins international expansion into Hungary and Slovenia.',                                      country: 'Europe' },
  { year: 1994, title: 'USA Enters',       description: 'Red Bull arrives in California. The US market ignites.',                                                  country: 'USA' },
  { year: 2004, title: 'Into Formula 1',   description: 'Red Bull Racing enters Formula 1, launching one of sport\'s most dominant eras.',                        country: 'Global' },
  { year: 2012, title: 'Space Jump',       description: 'Felix Baumgartner breaks the sound barrier in a freefall from 39km altitude. Watched by 8M live.',       country: 'Space' },
  { year: 2023, title: 'Championship',     description: 'Max Verstappen wins his third consecutive F1 World Championship with Red Bull Racing.',                   country: 'Global' },
  { year: 2024, title: '12 Billion',       description: 'Red Bull sells 12.1 billion cans. The wings spread to 175 countries worldwide.',                         country: 'World' },
]

export default function BrandTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef     = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ScrollTrigger || !trackRef.current || !containerRef.current) return

      const track = trackRef.current
      const totalWidth = track.scrollWidth - window.innerWidth * 0.8

      if (totalWidth <= 0) return

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${totalWidth + 200}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })

      // Animate each card on scroll
      const cards = track.querySelectorAll('.timeline-card')
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            scrollTrigger: {
              trigger: containerRef.current,
              start: `${i * 12}% top`,
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    },
    { scope: containerRef }
  )

  return (
    <section className="relative bg-rb-dark" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-rb-blue text-sm tracking-[0.3em] uppercase mb-2">Our story</p>
          <h2 className="font-display text-section text-white leading-none">
            40 YEARS OF <span className="text-gradient-blue">WINGS</span>
          </h2>
        </motion.div>
      </div>

      {/* Scrolling track */}
      <div className="overflow-hidden py-16">
        <div
          ref={trackRef}
          className="flex gap-8 pl-[10vw]"
          style={{ paddingRight: '20vw' }}
        >
          {/* Timeline line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-rb-muted pointer-events-none" />

          {timeline.map((entry, i) => (
            <div
              key={entry.year}
              className="timeline-card flex-shrink-0 w-72 opacity-0"
            >
              {/* Connector dot */}
              <div className="flex flex-col items-center mb-6">
                <div className="w-3 h-3 rounded-full bg-rb-blue ring-4 ring-rb-blue/20 mb-2" style={{ boxShadow: '0 0 8px #0057ff' }} />
                <div className="w-px h-8 bg-rb-muted" />
              </div>

              {/* Card */}
              <div className="bg-rb-gray border border-rb-muted rounded-2xl p-6 hover:border-rb-blue/40 hover:shadow-[0_0_20px_rgba(0,87,255,0.15)] transition-all duration-300">
                <span className="font-display text-4xl text-rb-blue">{entry.year}</span>
                {entry.country && (
                  <span className="ml-3 text-xs font-body tracking-widest uppercase text-rb-text">
                    {entry.country}
                  </span>
                )}
                <h3 className="font-display text-xl text-white mt-2 mb-3">{entry.title}</h3>
                <p className="font-body text-rb-text text-sm leading-relaxed">{entry.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
