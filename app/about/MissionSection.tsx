'use client'

import { motion } from 'framer-motion'
import { Zap, Globe, Trophy, Heart } from 'lucide-react'
import { staggerContainer, fadeInUp } from '@/lib/animations/variants'

const values = [
  {
    icon: Zap,
    title: 'Energy',
    description: 'We fuel the potential in every human being — not just athletes, but dreamers, creators, and innovators.',
  },
  {
    icon: Globe,
    title: 'Global',
    description: 'From 175 countries to the stratosphere, Red Bull exists wherever people push limits.',
  },
  {
    icon: Trophy,
    title: 'Excellence',
    description: 'We back only the best — in sport, music, gaming, and culture.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Every can represents decades of passion for what humans are capable of.',
  },
]

export default function MissionSection() {
  return (
    <section className="py-28 bg-rb-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-rb-red text-sm tracking-[0.3em] uppercase mb-4">Mission</p>
            <h2 className="font-display text-section text-white leading-none mb-6">
              WE FUEL <span className="text-gradient-red">HUMAN</span>
              <br />POTENTIAL
            </h2>
            <p className="font-body text-rb-silver leading-relaxed mb-4">
              Dietrich Mateschitz and Chaleo Yoovidhya created Red Bull in 1987 with a simple mission:
              give people the energy to achieve the extraordinary.
            </p>
            <p className="font-body text-rb-text leading-relaxed">
              Today, Red Bull is more than a drink. It&apos;s a global media company, a sports sponsor,
              a cultural curator — a brand that says yes when everyone else says impossible.
            </p>
          </motion.div>

          <div
            className="relative h-80 lg:h-96 rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1a0005 0%, #0a0a0a 100%)',
              border: '1px solid rgba(232,0,45,0.2)',
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="font-display text-[8rem] text-rb-red/10 leading-none select-none">RB</div>
                <p className="font-display text-rb-red text-2xl tracking-widest">SINCE 1987</p>
                <p className="font-body text-rb-text text-sm mt-2 tracking-widest uppercase">Austria → World</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={fadeInUp}
              className="p-6 rounded-2xl bg-rb-gray border border-rb-muted hover:border-rb-red/30 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-rb-muted flex items-center justify-center mb-4 group-hover:bg-rb-red/10 transition-colors duration-300">
                <Icon size={20} className="text-rb-red" />
              </div>
              <h3 className="font-display text-xl text-white mb-2">{title}</h3>
              <p className="font-body text-rb-text text-sm leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
