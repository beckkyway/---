import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import BrandTimeline from '@/components/sections/BrandTimeline'
import StatsSection from '@/components/sections/StatsSection'
import AboutHero from './AboutHero'
import MissionSection from './MissionSection'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind Red Bull. From a Thai energy tonic to a global phenomenon.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-rb-dark">
      <AboutHero />
      <BrandTimeline />
      <MissionSection />
      <StatsSection />
    </div>
  )
}
