import type { SportEvent } from '@/types'

export const featuredEvents: SportEvent[] = [
  {
    id: 'ev-f1-monaco',
    title: 'Monaco Grand Prix',
    date: '2026-05-25',
    location: 'Monte Carlo',
    sport: 'Formula 1',
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=800&q=80',
    description: 'The most glamorous race on the calendar.',
  },
  {
    id: 'ev-cliff-azores',
    title: 'Cliff Diving World Series',
    date: '2026-06-14',
    location: 'Azores, Portugal',
    sport: 'Cliff Diving',
    image: 'https://images.unsplash.com/photo-1547586696-ea22b4d4235d?w=800&q=80',
    description: 'Elite divers plunge from 27-meter heights.',
  },
  {
    id: 'ev-bmx-barcelona',
    title: 'BMX Masters Barcelona',
    date: '2026-07-20',
    location: 'Barcelona, Spain',
    sport: 'BMX',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    description: 'The world\'s best riders clash in Spain.',
  },
  {
    id: 'ev-skate-la',
    title: 'Skate Battle LA',
    date: '2026-08-10',
    location: 'Los Angeles, USA',
    sport: 'Skateboarding',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    description: 'LA streets become the world\'s biggest skate arena.',
  },
  {
    id: 'ev-esports',
    title: 'Esports Championship',
    date: '2026-09-05',
    location: 'Berlin, Germany',
    sport: 'Esports',
    image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=800&q=80',
    description: 'Digital warriors battle for the ultimate crown.',
  },
]
