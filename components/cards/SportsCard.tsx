'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react'
import type { SportEvent } from '@/types'

interface SportsCardProps {
  event: SportEvent
  index?: number
}

export default function SportsCard({ event, index = 0 }: SportsCardProps) {
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group relative rounded-2xl overflow-hidden bg-rb-gray border border-rb-muted hover:border-rb-blue/40 hover:shadow-[0_0_20px_rgba(0,87,255,0.15)] transition-all duration-300 cursor-pointer"
      data-cursor="hover"
    >
      <Link href={`/sports`} aria-label={`View ${event.title}`}>
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rb-gray via-rb-gray/20 to-transparent" />

          {/* Sport tag */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-rb-blue text-white font-body font-bold text-xs tracking-widest uppercase rounded shadow-[0_0_10px_rgba(0,87,255,0.5)]">
              {event.sport}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-display text-xl tracking-wide text-white leading-tight group-hover:text-rb-blue transition-colors duration-200">
              {event.title}
            </h3>
            <ArrowUpRight
              size={18}
              className="text-rb-text group-hover:text-rb-blue flex-shrink-0 mt-0.5 transition-colors duration-200"
            />
          </div>

          <p className="font-body text-rb-text text-sm leading-relaxed mb-4 line-clamp-2">
            {event.description}
          </p>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-rb-silver/70 font-body text-xs">
              <Calendar size={12} />
              <span>{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2 text-rb-silver/70 font-body text-xs">
              <MapPin size={12} />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
