'use client'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

// ScrollTrigger is only registered client-side
let ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger | null = null

if (typeof window !== 'undefined') {
  const { ScrollTrigger: ST } = require('gsap/ScrollTrigger')
  ScrollTrigger = ST
  gsap.registerPlugin(ST, useGSAP)
}

export { gsap, ScrollTrigger, useGSAP }
