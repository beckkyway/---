'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      className="relative card-flip-container w-64 h-80 flex-shrink-0 rounded-2xl cursor-pointer group"
      whileHover={{
        boxShadow: `0 0 40px 8px ${product.color}55`,
        y: -8,
      }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      data-cursor="hover"
    >
      <div className="card-flip-inner w-full h-full rounded-2xl">
        {/* Front */}
        <div className="card-face absolute inset-0 rounded-2xl overflow-hidden bg-rb-gray border border-rb-muted">
          <div className="absolute inset-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 256px"
              className="object-cover opacity-70 group-hover:opacity-80 transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rb-dark via-rb-dark/40 to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span
              className="inline-block text-xs font-body font-bold tracking-widest uppercase px-2 py-1 rounded mb-2"
              style={{ backgroundColor: `${product.color}22`, color: product.color, border: `1px solid ${product.color}44` }}
            >
              {product.flavor}
            </span>
            <h3 className="font-display text-xl tracking-wide text-white leading-tight">{product.name}</h3>
            <p className="font-body text-rb-text text-sm mt-1">{product.size}</p>
          </div>
        </div>

        {/* Back */}
        <div className="card-back absolute inset-0 rounded-2xl bg-rb-gray border p-6 flex flex-col justify-between"
          style={{ borderColor: `${product.color}44` }}
        >
          <div>
            <h3 className="font-display text-2xl tracking-wide mb-1" style={{ color: product.color }}>
              {product.flavor}
            </h3>
            <p className="font-body text-rb-silver text-sm leading-relaxed">{product.description}</p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between font-body text-sm">
              <span className="text-rb-text">Calories</span>
              <span className="text-white font-semibold">{product.calories} kcal</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-rb-text">Caffeine</span>
              <span className="text-white font-semibold">{product.caffeine}</span>
            </div>
            <div className="flex justify-between font-body text-sm">
              <span className="text-rb-text">Size</span>
              <span className="text-white font-semibold">{product.size}</span>
            </div>
          </div>

          <a
            href="https://www.redbull.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center py-2.5 rounded font-body font-bold text-sm tracking-widest uppercase text-white transition-all duration-200"
            style={{
              background: `linear-gradient(90deg, ${product.color}, ${product.color}cc)`,
            }}
          >
            Buy Now
          </a>
        </div>
      </div>
    </motion.div>
  )
}
