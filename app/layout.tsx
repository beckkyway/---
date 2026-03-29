import type { Metadata } from 'next'
import { Bebas_Neue, Barlow_Condensed } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/ui/PageTransition'

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
})

const barlow = Barlow_Condensed({
  weight: ['300', '400', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://redbull-wings.vercel.app'),
  title: {
    default: 'Red Bull — Gives You Wings',
    template: '%s | Red Bull',
  },
  description:
    'Red Bull Energy Drink. Vitalizes body and mind. Trusted by 700+ athletes in 175 countries.',
  keywords: ['Red Bull', 'energy drink', 'wings', 'extreme sports', 'F1', 'skateboarding'],
  openGraph: {
    title: 'Red Bull — Gives You Wings',
    description: 'The energy drink that fuels the world\'s most extreme athletes.',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Red Bull — Gives You Wings',
    description: 'The energy drink that fuels the world\'s most extreme athletes.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${bebas.variable} ${barlow.variable}`}>
      <body>
        <Navbar />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
