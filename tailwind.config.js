/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'zc-bg-900': '#0b1020',
        'zc-deep-purple': '#1b1530',
        'zc-steel': '#b7bec6',
        'zc-electric': '#00d4ff',
        'zc-cyan-600': '#00b4d8',
        'zc-gold': '#d4af37',
        'zc-white': '#ffffff',
        'zc-muted': '#9aa3b2',
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'zc-soft': '0 6px 20px rgba(0,0,0,0.6)',
        'zc-card': '0 4px 12px rgba(0,0,0,0.4)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        }
      }
    },
  },
  plugins: [],
};