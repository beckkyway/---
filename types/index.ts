export interface Product {
  id: string
  name: string
  flavor: string
  size: string
  calories: number
  caffeine: string
  image: string
  color: string
  description: string
  tags: string[]
  ingredients?: string[]
}

export interface Athlete {
  id: string
  name: string
  sport: string
  country: string
  image: string
  achievements: string[]
}

export interface Sport {
  id: string
  name: string
  slug: string
  description: string
  image: string
  color: string
  events: SportEvent[]
}

export interface SportEvent {
  id: string
  title: string
  date: string
  location: string
  sport: string
  image: string
  description: string
}

export interface TimelineEntry {
  year: number
  title: string
  description: string
  country?: string
}

export interface Office {
  city: string
  country: string
  address: string
  phone?: string
}
