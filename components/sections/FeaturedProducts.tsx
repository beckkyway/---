'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useGSAP, gsap, ScrollTrigger } from '@/lib/animations/gsap-utils'
import ProductCard from '@/components/cards/ProductCard'
import { products } from '@/lib/data/products'

export default function FeaturedProducts() {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef     = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      if (!ScrollTrigger || !trackRef.current || !containerRef.current) return

      const track = trackRef.current
      const totalWidth = track.scrollWidth - window.innerWidth

      if (totalWidth <= 0) return

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: `+=${totalWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section className="relative bg-rb-dark">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-24 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-body text-rb-red text-sm tracking-[0.3em] uppercase mb-2">Line-up</p>
          <h2 className="font-display text-section text-white leading-none">
            FEATURED <span className="text-gradient-red">PRODUCTS</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scroll */}
      <div ref={containerRef} className="overflow-hidden">
        <div
          ref={trackRef}
          className="horizontal-scroll-track px-16 py-12 gap-8"
          style={{ paddingRight: '20vw' }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
