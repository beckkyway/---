'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=60"
          alt="Extreme sports background"
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rb-dark via-rb-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-rb-dark via-transparent to-rb-dark/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="font-body text-rb-red text-sm tracking-[0.3em] uppercase mb-4"
        >
          Est. 1987
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display leading-none text-white mb-6"
          style={{ fontSize: 'var(--fs-display)' }}
        >
          THE STORY BEHIND
          <br />
          <span className="text-gradient-red">THE WINGS</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-rb-silver text-lg max-w-2xl leading-relaxed"
        >
          Red Bull was born from a simple insight: people need energy. From a small drink
          discovered in Thailand to the world&apos;s most recognized energy brand —
          this is our story.
        </motion.p>
      </div>
    </section>
  )
}
