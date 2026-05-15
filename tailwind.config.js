/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#111827',
        cloud: '#f7f8ff',
        line: '#e5e7eb',
        brass: '#b98938',
        pine: '#0f9f8e',
        night: '#080b18',
        aqua: '#22d3ee',
        coral: '#fb7185',
        lemon: '#facc15',
        iris: '#8b5cf6',
      },
      boxShadow: {
        soft: '0 20px 70px rgba(15, 23, 42, 0.10)',
        lift: '0 24px 80px rgba(15, 23, 42, 0.16)',
        glow: '0 24px 80px rgba(34, 211, 238, 0.22)',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        gradient: 'gradient 12s ease infinite',
        shine: 'shine 4s ease-in-out infinite',
        drift: 'drift 20s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shine: {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '55%, 100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate(var(--rotate)) scale(0.9)' },
          '25%': { transform: 'translate3d(var(--x1), var(--y1), 0) rotate(calc(var(--rotate) + 28deg)) scale(1.08)' },
          '50%': { transform: 'translate3d(var(--x2), var(--y2), 0) rotate(calc(var(--rotate) - 32deg)) scale(0.95)' },
          '75%': { transform: 'translate3d(var(--x3), var(--y3), 0) rotate(calc(var(--rotate) + 18deg)) scale(1.12)' },
        },
      },
    },
  },
  plugins: [],
};
