import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'rb-blue':       '#0057FF',
        'rb-blue-light': '#3d8bff',
        // legacy aliases so old className refs still resolve
        'rb-red':        '#0057FF',
        'rb-red-light':  '#3d8bff',
        'rb-dark':       '#060b18',
        'rb-silver':     '#c0c0c0',
        'rb-gray':       '#0d1526',
        'rb-muted':      '#1a2540',
        'rb-text':       '#6a7a9a',
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        body:    ['var(--font-barlow)', 'sans-serif'],
      },
      fontSize: {
        'hero':    'var(--fs-hero)',
        'display': 'var(--fs-display)',
        'section': 'var(--fs-section)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px 2px rgba(0,87,255,0.3)' },
          '50%':       { boxShadow: '0 0 50px 10px rgba(0,87,255,0.7)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition:  '200% center' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        'bg-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        'electric-expand': {
          '0%':   { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        'scan-sweep': {
          '0%':   { top: '0%', opacity: '0' },
          '10%':  { opacity: '0.6' },
          '90%':  { opacity: '0.6' },
          '100%': { top: '100%', opacity: '0' },
        },
        'neon-flicker': {
          '0%, 90%, 100%': { opacity: '1' },
          '92%':           { opacity: '0.4' },
          '96%':           { opacity: '0.8' },
          '98%':           { opacity: '0.3' },
        },
        'energy-wave': {
          '0%':   { transform: 'scaleX(0)', opacity: '0.8' },
          '100%': { transform: 'scaleX(1)', opacity: '0' },
        },
        'speed-lines-x': {
          '0%':   { transform: 'translateX(-120%)', opacity: '0' },
          '20%':  { opacity: '0.5' },
          '80%':  { opacity: '0.5' },
          '100%': { transform: 'translateX(120%)', opacity: '0' },
        },
      },
      animation: {
        'glow-pulse':      'glow-pulse 2s ease-in-out infinite',
        'shimmer':         'shimmer 3s linear infinite',
        'float':           'float 6s ease-in-out infinite',
        'bg-shift':        'bg-shift 8s ease infinite',
        'electric-expand': 'electric-expand 2s ease-out infinite',
        'scan-sweep':      'scan-sweep 3s ease-in-out infinite',
        'neon-flicker':    'neon-flicker 4s ease-in-out infinite',
        'energy-wave':     'energy-wave 1.5s ease-out infinite',
        'speed-lines-x':   'speed-lines-x 2s ease-in-out infinite',
      },
      backgroundImage: {
        'rb-gradient':      'linear-gradient(135deg, #060b18 0%, #00071a 50%, #060b18 100%)',
        'rb-blue-gradient': 'linear-gradient(90deg, #0057FF 0%, #3d8bff 100%)',
        'rb-red-gradient':  'linear-gradient(90deg, #0057FF 0%, #3d8bff 100%)',
        'rb-radial':        'radial-gradient(ellipse at center, #001040 0%, #060b18 70%)',
        'shimmer-silver':   'linear-gradient(90deg, transparent 0%, rgba(192,192,192,0.15) 50%, transparent 100%)',
        'shimmer-blue':     'linear-gradient(90deg, transparent 0%, rgba(0,87,255,0.2) 50%, transparent 100%)',
      },
      transitionTimingFunction: {
        'rb-ease': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
