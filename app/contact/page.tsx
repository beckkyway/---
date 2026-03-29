import type { Metadata } from 'next'
import ContactClient from './ContactClient'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Red Bull. Find our offices around the world.',
}

export default function ContactPage() {
  return <ContactClient />
}
