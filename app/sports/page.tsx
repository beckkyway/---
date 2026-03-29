import type { Metadata } from 'next'
import SportsPageClient from './SportsPageClient'

export const metadata: Metadata = {
  title: 'Sports',
  description: 'Red Bull sports — Formula 1, Cliff Diving, BMX, Skateboarding, Esports.',
}

export default function SportsPage() {
  return <SportsPageClient />
}
