'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import SportsCard from '@/components/cards/SportsCard'
import ParallaxSection from '@/components/ui/ParallaxSection'
import { sports } from '@/lib/data/sports'

export default function SportsPageClient() {
  const [activeCategory, setActiveCategory] = useState(sports[0].id)
  const activeSport = sports.find((s) => s.id === activeCategory) ?? sports[0]

  return (
    <div className="min-h-screen bg-rb-dark">
      {/* Parallax Hero */}
      <section className="relative h-[65vh] flex items-end overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSport.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-0"
          >
            <ParallaxSection offset={60} className="h-full">
              <div className="relative w-full h-full" style={{ minHeight: '65vh' }}>
                <Image
                  src={activeSport.image}
                  alt={activeSport.name}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </ParallaxSection>
          </motion.div>
        </AnimatePresence>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-rb-dark via-rb-dark/30 to-transparent z-10" />
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at bottom left, ${activeSport.color}22, transparent 60%)` }}
        />

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full pb-12 pt-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSport.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-body font-bold text-xs tracking-[0.3em] uppercase mb-2"
                style={{ color: activeSport.color }}>
                Red Bull Sports
              </p>
              <h1 className="font-display leading-none text-white mb-3"
                style={{ fontSize: 'var(--fs-display)' }}>
                {activeSport.name.toUpperCase()}
              </h1>
              <p className="font-body text-rb-silver max-w-xl">{activeSport.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Category tabs */}
      <div className="sticky top-20 z-30 bg-rb-dark/95 backdrop-blur-md border-b border-rb-muted">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex gap-0 overflow-x-auto scrollbar-hide">
            {sports.map((sport) => (
              <button
                key={sport.id}
                onClick={() => setActiveCategory(sport.id)}
                className={`relative flex-shrink-0 px-6 py-4 font-body font-bold text-xs tracking-widest uppercase transition-colors duration-200 ${
                  activeCategory === sport.id ? 'text-white' : 'text-rb-text hover:text-rb-silver'
                }`}
              >
                {sport.name}
                {activeCategory === sport.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ backgroundColor: activeSport.color }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Events grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSport.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-white text-4xl mb-10">
              {activeSport.name.toUpperCase()} <span className="text-rb-text text-2xl">EVENTS</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeSport.events.map((event, i) => (
                <SportsCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
