/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'gold-primary': '#D4AF37',
        'gold-dark': '#B8860B',
        'gold-light': '#FFD700',
        'gold-pale': '#E6D5B8',
        'beige-primary': '#FAF0E6',
        'beige-light': '#FFF8F0',
        'cream': '#FFFBF2',
        'text-dark': '#1A1512',
        'text-muted': '#8B7355',
      },
      fontFamily: {
        'playfair': ['"Playfair Display"', 'serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glowPulse 8s ease-in-out infinite',
        'float-orbs': 'floatOrbs 20s ease-in-out infinite',
        'float-particles': 'floatParticles 15s ease-in-out infinite',
        'subtle-float': 'subtleFloat 6s ease-in-out infinite',
        'glow-breath': 'glowBreath 4s ease-in-out infinite',
        'shimmer-line': 'shimmerLine 3s ease-in-out infinite',
        'scroll-wheel': 'scrollWheel 2s infinite',
        'fade-in': 'fadeIn 1s ease forwards',
        'fade-in-divider': 'fadeInDivider 1s ease 1s forwards',
        'fade-in-scroll': 'fadeIn 1s ease 1.5s forwards',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { opacity: '0.5', transform: 'translate(-50%, -50%) scale(1)' },
          '50%': { opacity: '0.8', transform: 'translate(-50%, -50%) scale(1.1)' },
        },
        floatOrbs: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        floatParticles: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.6' },
          '50%': { transform: 'translateY(-20px) scale(1.2)', opacity: '1' },
        },
        subtleFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glowBreath: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.1)' },
        },
        shimmerLine: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        scrollWheel: {
          '0%': { opacity: '1', transform: 'translateX(-50%) translateY(0)' },
          '100%': { opacity: '0', transform: 'translateX(-50%) translateY(15px)' },
        },
        fadeIn: {
          'to': { opacity: '1' },
        },
        fadeInDivider: {
          'to': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
