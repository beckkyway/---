import type { Metadata } from 'next'
import Hero from '@/components/sections/Hero'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import StatsSection from '@/components/sections/StatsSection'
import AthletesGrid from '@/components/sections/AthletesGrid'
import EventsSection from '@/components/sections/EventsSection'

export const metadata: Metadata = {
  title: 'Red Bull — Gives You Wings',
  description: 'The original energy drink. 12 billion cans sold. 175 countries. No limits.',
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <StatsSection />
      <AthletesGrid />
      <EventsSection />
    </>
  )
}
