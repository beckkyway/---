'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import SportsCard from '@/components/cards/SportsCard'
import { featuredEvents } from '@/lib/data/events'
import { ArrowRight } from 'lucide-react'

export default function EventsSection() {
  return (
    <section className="py-28 bg-rb-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-body text-rb-blue text-sm tracking-[0.3em] uppercase mb-2">Calendar</p>
            <h2 className="font-display text-section text-white leading-none">
              UPCOMING <span className="text-gradient-blue">EVENTS</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/sports"
              className="flex items-center gap-2 font-body font-semibold text-sm tracking-widest uppercase text-rb-silver hover:text-white transition-colors duration-200 group"
            >
              All Events
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredEvents.slice(0, 3).map((event, i) => (
            <SportsCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
