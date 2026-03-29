'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, MessageSquare, Play, Music, MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react'
import { staggerContainer, fadeInUp } from '@/lib/animations/variants'
import type { Office } from '@/types'

const socials = [
  { href: 'https://instagram.com/redbull', icon: Camera,        label: 'Instagram',   handle: '@redbull' },
  { href: 'https://twitter.com/redbull',   icon: MessageSquare, label: 'X / Twitter', handle: '@redbull' },
  { href: 'https://youtube.com/redbull',   icon: Play,          label: 'YouTube',     handle: 'Red Bull' },
  { href: 'https://tiktok.com/@redbull',   icon: Music,         label: 'TikTok',      handle: '@redbull' },
]

const offices: Office[] = [
  { city: 'Fuschl am See',  country: 'Austria',   address: 'Red Bull Ring, 5330 Fuschl am See',    phone: '+43 6229 2020' },
  { city: 'Santa Monica',   country: 'USA',        address: '1740 Stewart St, Santa Monica, CA',   phone: '+1 310 393 4647' },
  { city: 'London',         country: 'UK',         address: '150 North Wharf Road, London W2 1LA',  phone: '+44 20 7000 0000' },
  { city: 'Tokyo',          country: 'Japan',      address: '2-1-1 Nishi-Shinjuku, Tokyo',          phone: '+81 3 0000 0000' },
  { city: 'Sydney',         country: 'Australia',  address: '333 George Street, Sydney NSW 2000',   phone: '+61 2 0000 0000' },
  { city: 'São Paulo',      country: 'Brazil',     address: 'Av. Paulista 1000, São Paulo',          phone: '+55 11 0000 0000' },
]

export default function ContactClient() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    setTimeout(() => setSubmitted(true), 400)
  }

  return (
    <div className="min-h-screen bg-rb-dark pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <p className="font-body text-rb-red text-sm tracking-[0.3em] uppercase mb-2">Reach out</p>
          <h1 className="font-display text-section text-white leading-none">
            GET IN <span className="text-gradient-red">TOUCH</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-start gap-4 py-12"
              >
                <CheckCircle size={48} className="text-rb-red" />
                <h2 className="font-display text-3xl text-white">Message received.</h2>
                <p className="font-body text-rb-silver">We&apos;ll get back to you with wings.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-body text-rb-silver text-xs tracking-widest uppercase mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-rb-gray border border-rb-muted rounded-lg px-4 py-3 font-body text-white placeholder-rb-text focus:outline-none focus:ring-2 focus:ring-rb-red focus:border-transparent transition-all duration-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block font-body text-rb-silver text-xs tracking-widest uppercase mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-rb-gray border border-rb-muted rounded-lg px-4 py-3 font-body text-white placeholder-rb-text focus:outline-none focus:ring-2 focus:ring-rb-red focus:border-transparent transition-all duration-200"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block font-body text-rb-silver text-xs tracking-widest uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-rb-gray border border-rb-muted rounded-lg px-4 py-3 font-body text-white placeholder-rb-text focus:outline-none focus:ring-2 focus:ring-rb-red focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Tell us what's on your mind..."
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center gap-3 px-8 py-4 bg-rb-red text-white font-body font-bold text-sm tracking-widest uppercase rounded hover:bg-rb-red-light transition-all duration-300 hover:shadow-[0_0_30px_rgba(232,0,45,0.5)]"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            )}

            {/* Socials */}
            <div className="mt-12">
              <p className="font-body text-rb-silver text-xs tracking-widest uppercase mb-4">Follow Us</p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map(({ href, icon: Icon, label, handle }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg border border-rb-muted hover:border-rb-red/40 transition-colors duration-200 group"
                    aria-label={label}
                  >
                    <Icon size={16} className="text-rb-text group-hover:text-rb-red transition-colors duration-200" />
                    <div>
                      <p className="font-body text-xs text-white">{label}</p>
                      <p className="font-body text-xs text-rb-text">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Offices */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="font-body text-rb-silver text-xs tracking-widest uppercase mb-6">Global Offices</p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {offices.map((office) => (
                <motion.div
                  key={office.city}
                  variants={fadeInUp}
                  className="p-5 rounded-xl bg-rb-gray border border-rb-muted hover:border-rb-red/30 transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin size={14} className="text-rb-red flex-shrink-0" />
                    <div>
                      <p className="font-display text-lg text-white">{office.city}</p>
                      <p className="font-body text-rb-text text-xs">{office.country}</p>
                    </div>
                  </div>
                  <p className="font-body text-rb-text text-xs mb-2 leading-relaxed">{office.address}</p>
                  {office.phone && (
                    <div className="flex items-center gap-2 text-rb-text">
                      <Phone size={12} />
                      <span className="font-body text-xs">{office.phone}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>

            {/* Email */}
            <div className="mt-8 p-5 rounded-xl border border-rb-red/20 bg-rb-red/5">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-rb-red" />
                <div>
                  <p className="font-body font-semibold text-white text-sm">General Inquiries</p>
                  <p className="font-body text-rb-text text-xs mt-0.5">contact@redbull.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
