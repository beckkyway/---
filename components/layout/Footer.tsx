import Link from 'next/link'
import { Camera, MessageSquare, Play, Music } from 'lucide-react'

const navLinks = [
  { href: '/',         label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about',    label: 'About' },
  { href: '/sports',   label: 'Sports' },
  { href: '/contact',  label: 'Contact' },
]

const socials = [
  { href: 'https://instagram.com/redbull', icon: Camera,        label: 'Instagram' },
  { href: 'https://twitter.com/redbull',   icon: MessageSquare, label: 'Twitter / X' },
  { href: 'https://youtube.com/redbull',   icon: Play,          label: 'YouTube' },
  { href: 'https://tiktok.com/@redbull',   icon: Music,         label: 'TikTok' },
]

export default function Footer() {
  return (
    <footer className="bg-rb-dark border-t border-rb-muted">
      {/* Blue line */}
      <div className="h-px bg-rb-blue-gradient w-full" style={{ boxShadow: '0 0 8px rgba(0,87,255,0.6)' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" fill="#0057ff" />
                <path d="M8 21 L16 8 L24 21" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
              <span className="font-display text-xl tracking-widest">RED BULL</span>
            </div>
            <p className="font-body text-rb-text text-sm leading-relaxed max-w-xs">
              Red Bull gives you wings. Trusted by 700+ athletes in 175 countries. 40 years of energy.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-lg tracking-widest text-rb-silver mb-4">Navigation</h3>
            <ul className="space-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-rb-text text-sm tracking-wide hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-display text-lg tracking-widest text-rb-silver mb-4">Follow Us</h3>
            <div className="flex gap-4 flex-wrap">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded border border-rb-muted text-rb-text hover:text-white hover:border-rb-blue hover:shadow-[0_0_10px_rgba(0,87,255,0.4)] transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-rb-muted flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-rb-text font-body">
          <p>© {new Date().getFullYear()} Red Bull GmbH. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
