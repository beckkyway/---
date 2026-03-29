'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import ParallaxSection from '@/components/ui/ParallaxSection'
import { athletes } from '@/lib/data/athletes'
import { staggerContainer } from '@/lib/animations/variants'

export default function AthletesGrid() {
  return (
    <section className="py-28 bg-rb-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-body text-rb-blue text-sm tracking-[0.3em] uppercase mb-2">Wings in motion</p>
          <h2 className="font-display text-section text-white leading-none">
            OUR <span className="text-gradient-blue">ATHLETES</span>
          </h2>
        </motion.div>

        {/* Asymmetric grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {athletes.map((athlete, i) => (
            <motion.div
              key={athlete.id}
              initial={{ opacity: 0, y: 40 + i * 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${
                i === 0 ? 'lg:col-span-2 lg:row-span-2 aspect-[4/3]' : 'aspect-square'
              }`}
              whileHover={{ scale: 1.02 }}
            >
              <ParallaxSection offset={30} className="h-full">
                <div className="relative w-full h-full" style={{ minHeight: i === 0 ? '400px' : '240px' }}>
                  <Image
                    src={athlete.image}
                    alt={athlete.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 400px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rb-dark via-rb-dark/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="font-body text-rb-blue text-xs tracking-widest uppercase mb-1">{athlete.sport}</p>
                    <h3 className="font-display text-white text-xl tracking-wide">{athlete.name}</h3>
                    <p className="font-body text-rb-silver/70 text-xs mt-1">{athlete.country}</p>
                  </div>
                </div>
              </ParallaxSection>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
