'use client'

import { motion } from 'framer-motion'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { staggerContainer, fadeInUp } from '@/lib/animations/variants'

const stats = [
  { target: 12.1, suffix: 'B', label: 'Cans Sold', decimals: 1 },
  { target: 175,  suffix: '+', label: 'Countries'  },
  { target: 700,  suffix: '+', label: 'Athletes'   },
  { target: 40,   suffix: '',  label: 'Years'       },
]

export default function StatsSection() {
  return (
    <section className="relative py-28 overflow-hidden bg-rb-dark">
      {/* Animated scan line */}
      <div className="scan-line" />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #0057ff66, transparent)' }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #0057ff66, transparent)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] opacity-[0.07] rounded-full"
          style={{ background: 'radial-gradient(ellipse, #0057ff, transparent 70%)' }}
        />
        {/* Horizontal energy lines */}
        {[20, 50, 80].map((top, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px opacity-10"
            style={{
              top: `${top}%`,
              background: 'linear-gradient(90deg, transparent 0%, #0057ff 50%, transparent 100%)',
              animation: `energy-wave 2s ease-out infinite ${i * 0.7}s`,
              transformOrigin: 'left center',
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-body text-rb-blue text-sm tracking-[0.3em] uppercase text-center mb-2"
        >
          By the numbers
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-section text-white leading-none text-center mb-16"
        >
          GLOBAL <span className="text-gradient-blue">IMPACT</span>
        </motion.h2>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4"
        >
          {stats.map(({ target, suffix, label, decimals }) => (
            <motion.div
              key={label}
              variants={fadeInUp}
              className="text-center group relative"
            >
              {/* Glow backdrop on hover */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'radial-gradient(ellipse at center, rgba(0,87,255,0.12) 0%, transparent 70%)' }} />

              <div className="relative inline-block">
                <div
                  className="font-display leading-none mb-2 text-white group-hover:text-rb-blue transition-colors duration-300"
                  style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
                >
                  <AnimatedCounter
                    target={target}
                    suffix={suffix}
                    decimals={decimals ?? 0}
                    duration={2500}
                  />
                </div>
                {/* Animated underline */}
                <div
                  className="h-px w-0 group-hover:w-full transition-all duration-500 mx-auto mb-2"
                  style={{ background: 'linear-gradient(90deg, #0057ff, #3d8bff)', boxShadow: '0 0 6px #0057ff' }}
                />
              </div>
              <p className="font-body text-rb-silver text-sm tracking-widest uppercase">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
