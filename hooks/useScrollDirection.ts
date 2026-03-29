'use client'

import { useEffect, useState } from 'react'

type Direction = 'up' | 'down'

export function useScrollDirection(threshold = 10): Direction {
  const [direction, setDirection] = useState<Direction>('up')

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const update = () => {
      const scrollY = window.scrollY
      const delta = scrollY - lastScrollY

      if (Math.abs(delta) > threshold) {
        setDirection(delta > 0 ? 'down' : 'up')
        lastScrollY = scrollY
      }
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return direction
}
