'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/animations/gsap-utils'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    document.body.classList.add('custom-cursor-active')

    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    // quickTo for buttery smooth lag on the ring
    const xTo = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' })
    const dotXTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'none' })
    const dotYTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'none' })

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX - 20)
      yTo(e.clientY - 20)
      dotXTo(e.clientX - 4)
      dotYTo(e.clientY - 4)
    }

    const onMouseEnterInteractive = () => {
      gsap.to(ring, {
        scale: 2,
        borderColor: '#e8002d',
        backgroundColor: 'rgba(232,0,45,0.1)',
        duration: 0.3,
      })
    }

    const onMouseLeaveInteractive = () => {
      gsap.to(ring, {
        scale: 1,
        borderColor: 'rgba(192,192,192,0.5)',
        backgroundColor: 'transparent',
        duration: 0.3,
      })
    }

    window.addEventListener('mousemove', onMouseMove)

    const interactives = document.querySelectorAll('a, button, [data-cursor="hover"]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive)
      el.addEventListener('mouseleave', onMouseLeaveInteractive)
    })

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMouseMove)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive)
        el.removeEventListener('mouseleave', onMouseLeaveInteractive)
      })
    }
  }, [mounted])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Ring — lags behind */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 w-10 h-10 rounded-full border border-rb-silver/50 z-[9999]"
        style={{ transform: 'translate(-100px, -100px)' }}
        aria-hidden="true"
      />
      {/* Dot — instant follow */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 w-2 h-2 rounded-full bg-rb-red z-[9999]"
        style={{ transform: 'translate(-100px, -100px)' }}
        aria-hidden="true"
      />
    </>
  )
}
