'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { letterContainer, letterVariant } from '@/lib/animations/variants'

const HEADLINE = 'GIVES YOU'
const SUBLINE = 'WINGS'

/* Floating particle data */
const PARTICLES = [
  { x: '12%', y: '20%', size: 3, dur: 6, delay: 0 },
  { x: '85%', y: '15%', size: 2, dur: 8, delay: 1 },
  { x: '25%', y: '75%', size: 4, dur: 7, delay: 2 },
  { x: '60%', y: '80%', size: 2, dur: 9, delay: 0.5 },
  { x: '45%', y: '10%', size: 3, dur: 5, delay: 1.5 },
  { x: '70%', y: '60%', size: 2, dur: 11, delay: 3 },
  { x: '5%',  y: '55%', size: 3, dur: 7, delay: 2.5 },
  { x: '92%', y: '45%', size: 2, dur: 6, delay: 4 },
  { x: '38%', y: '35%', size: 2, dur: 10, delay: 1 },
  { x: '78%', y: '30%', size: 3, dur: 8, delay: 3.5 },
]

/* Horizontal speed lines */
const SPEED_LINES = [
  { top: '18%', width: 120, delay: 0,    dur: 3 },
  { top: '32%', width: 80,  delay: 0.8,  dur: 2.5 },
  { top: '48%', width: 160, delay: 1.4,  dur: 3.5 },
  { top: '63%', width: 90,  delay: 0.3,  dur: 2.8 },
  { top: '76%', width: 110, delay: 2,    dur: 3.2 },
]

function LetterSplit({ text, delay = 0 }: { text: string; delay?: number }) {
  const shouldReduce = useReducedMotion()
  const container = shouldReduce
    ? {}
    : { hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: delay } } }
  const letter = shouldReduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : letterVariant

  return (
    <motion.span
      variants={container as any}
      initial="hidden"
      animate="show"
      className="inline-block"
      style={{ perspective: '600px' }}
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} variants={letter} className="inline-block" style={{ display: 'inline-block' }}>
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}

export default function Hero() {
  const canRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const can = canRef.current
    if (!can) return
    let frame: number
    let start: number | null = null
    const animate = (ts: number) => {
      if (!start) start = ts
      const t = (ts - start) / 1000
      can.style.transform = `translateY(${Math.sin(t * 0.7) * 12}px) rotate(${Math.sin(t * 0.3) * 2}deg)`
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dark navy bg with animated shift */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, #060b18 0%, #000d2e 40%, #060b18 100%)',
          backgroundSize: '400% 400%',
          animation: 'bg-shift 10s ease infinite',
        }}
      />

      {/* Blue glow center */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(ellipse, #0057ff 0%, transparent 70%)',
            animation: 'glow-pulse 4s ease-in-out infinite',
          }}
        />
        {/* Secondary smaller glow offset to right */}
        <div
          className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(ellipse, #3d8bff 0%, transparent 70%)', animation: 'glow-pulse 6s ease-in-out infinite 1s' }}
        />
      </div>

      {/* Grid lines */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#c0c0c0 1px, transparent 1px), linear-gradient(90deg, #c0c0c0 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              background: i % 3 === 0 ? '#0057ff' : i % 3 === 1 ? '#3d8bff' : '#c0c0c0',
              boxShadow: `0 0 ${p.size * 3}px currentColor`,
              animation: `particle-float ${p.dur}s ease-in-out infinite ${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Horizontal speed lines — left side */}
      <div className="absolute left-0 w-1/2 inset-y-0 z-0 pointer-events-none overflow-hidden">
        {SPEED_LINES.map((line, i) => (
          <div
            key={i}
            className="absolute h-px"
            style={{
              top: line.top,
              left: 0,
              width: line.width,
              background: 'linear-gradient(90deg, transparent, #0057ff88, #3d8bff)',
              animation: `speed-lines-x ${line.dur}s ease-in-out infinite ${line.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Electric pulse rings around can */}
      <div className="absolute right-[5%] lg:right-[8%] top-1/2 -translate-y-1/2 z-9 pointer-events-none w-40 md:w-64 flex items-center justify-center">
        {[1, 2, 3].map((ring) => (
          <div
            key={ring}
            className="absolute w-32 h-32 md:w-48 md:h-48 rounded-full"
            style={{
              border: '1px solid rgba(0,87,255,0.4)',
              animation: `electric-expand 2s ease-out infinite ${(ring - 1) * 0.66}s`,
            }}
          />
        ))}
      </div>

      {/* Can visual */}
      <div
        className="absolute right-[5%] lg:right-[8%] top-1/2 -translate-y-1/2 z-10 w-40 h-72 md:w-64 md:h-[420px] opacity-90"
        aria-hidden="true"
      >
        <div ref={canRef}>
          <svg
            viewBox="0 0 160 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_60px_rgba(0,87,255,0.7)]"
          >
            <defs>
              <linearGradient id="canBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#0a0f20" />
                <stop offset="25%"  stopColor="#1a2540" />
                <stop offset="50%"  stopColor="#c0c0c0" />
                <stop offset="75%"  stopColor="#1a2540" />
                <stop offset="100%" stopColor="#0a0f20" />
              </linearGradient>
              <linearGradient id="canBlue" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#002280" />
                <stop offset="50%"  stopColor="#0057ff" />
                <stop offset="100%" stopColor="#002280" />
              </linearGradient>
              <linearGradient id="canAccent" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%"   stopColor="#001a60" />
                <stop offset="50%"  stopColor="#3d8bff" />
                <stop offset="100%" stopColor="#001a60" />
              </linearGradient>
              <radialGradient id="topGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="#888" />
                <stop offset="100%" stopColor="#444" />
              </radialGradient>
              <filter id="canGlow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            {/* Can body */}
            <rect x="10" y="30" width="140" height="360" rx="18" fill="url(#canBody)" />
            {/* Blue main stripe */}
            <rect x="10" y="120" width="140" height="180" fill="url(#canBlue)" />
            {/* Accent top stripe */}
            <rect x="10" y="115" width="140" height="15" fill="url(#canAccent)" opacity="0.8" />
            {/* White text zone */}
            <rect x="10" y="200" width="140" height="60" fill="rgba(255,255,255,0.06)" />
            {/* Logo text */}
            <text x="80" y="175" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold" fontFamily="Arial" letterSpacing="2">RED BULL</text>
            <text x="80" y="245" textAnchor="middle" fill="white" fontSize="11" fontFamily="Arial" letterSpacing="1" opacity="0.8">ENERGY DRINK</text>
            {/* Glow line detail */}
            <rect x="10" y="299" width="140" height="2" fill="#3d8bff" opacity="0.6" filter="url(#canGlow)" />
            {/* Top cap */}
            <ellipse cx="80" cy="30" rx="70" ry="14" fill="url(#topGrad)" />
            {/* Tab */}
            <ellipse cx="80" cy="18" rx="20" ry="4" fill="#aaa" />
            <rect x="72" y="10" width="4" height="12" rx="2" fill="#888" />
            {/* Bottom */}
            <ellipse cx="80" cy="390" rx="70" ry="14" fill="#1a2540" />
            {/* Shine */}
            <rect x="48" y="40" width="6" height="340" rx="3" fill="rgba(255,255,255,0.06)" />
            {/* Blue shine */}
            <rect x="100" y="130" width="3" height="150" rx="1.5" fill="rgba(61,139,255,0.3)" />
          </svg>
        </div>
      </div>

      {/* Scan line over entire hero */}
      <div className="scan-line z-10" />

      {/* Text content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-16 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-body font-semibold text-rb-blue text-sm tracking-[0.3em] uppercase mb-4 neon-underline inline-block"
          >
            Red Bull Energy Drink
          </motion.p>

          {/* Main headline */}
          <h1 className="font-display leading-none mb-2" style={{ fontSize: 'var(--fs-hero)' }}>
            <LetterSplit text={HEADLINE} delay={0.2} />
          </h1>
          <h1 className="font-display leading-none mb-8 text-gradient-blue" style={{ fontSize: 'var(--fs-hero)' }}>
            <LetterSplit text={SUBLINE} delay={0.8} />
          </h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="font-body text-rb-silver text-lg md:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Trusted by the world&apos;s most extreme athletes.
            12 billion cans. 175 countries. No limits.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/products"
              className="px-8 py-4 bg-rb-blue text-white font-body font-bold text-sm tracking-widest uppercase rounded hover:bg-rb-blue-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,87,255,0.7)] relative overflow-hidden group"
            >
              <span className="relative z-10">Explore Products</span>
              <span className="absolute inset-0 bg-shimmer-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-speed-lines-x" />
            </Link>
            <Link
              href="/sports"
              className="px-8 py-4 border border-rb-silver/30 text-rb-silver font-body font-bold text-sm tracking-widest uppercase rounded hover:border-rb-blue hover:text-white hover:shadow-[0_0_20px_rgba(0,87,255,0.3)] transition-all duration-300"
            >
              Watch Sports
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-rb-text"
      >
        <span className="font-body text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-rb-blue" />
        </motion.div>
      </motion.div>
    </section>
  )
}
