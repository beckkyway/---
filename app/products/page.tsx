'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProductCard from '@/components/cards/ProductCard'
import { products, productCategories } from '@/lib/data/products'

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.tags.includes(activeFilter))

  return (
    <div className="min-h-screen bg-rb-dark pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-body text-rb-red text-sm tracking-[0.3em] uppercase mb-2">Our range</p>
          <h1 className="font-display text-section text-white leading-none">
            ALL <span className="text-gradient-red">PRODUCTS</span>
          </h1>
          <p className="font-body text-rb-silver mt-4 max-w-xl">
            From the original to limited editions — every Red Bull is crafted to give you wings.
          </p>
        </motion.div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-14"
        >
          {productCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 font-body font-bold text-xs tracking-widest uppercase rounded transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-rb-red text-white shadow-[0_0_20px_rgba(232,0,45,0.4)]'
                  : 'border border-rb-muted text-rb-text hover:border-rb-red/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="flex flex-wrap gap-6 justify-center md:justify-start">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-body text-rb-text text-center mt-16 text-lg"
          >
            No products found for this category.
          </motion.p>
        )}
      </div>
    </div>
  )
}
