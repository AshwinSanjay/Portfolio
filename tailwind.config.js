/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: '#050505',
        'bg-soft': '#0B0B0C',
        surface: '#111112',
        'surface-border': 'rgba(255, 255, 255, 0.08)',
        'red-primary': '#D90F1E',
        'red-bright': '#FF1F2D',
        'red-deep': '#7A0A12',
        'red-glow': 'rgba(217, 15, 30, 0.45)',
        text: '#F5F5F5',
        'text-muted': '#9A9A9F',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Anton', 'sans-serif'],
        anton: ['Anton', 'sans-serif'],
        script: ['"Mrs Saint Delafield"', 'Allura', 'cursive'],
        body: ['"DM Sans"', 'Inter', 'sans-serif'],
        editorial: ['"Space Grotesk"', '"DM Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'red-gradient': 'linear-gradient(180deg, #FF2A36 0%, #B30E19 55%, #5E060C 100%)',
        'red-gradient-h': 'linear-gradient(90deg, #FF2A36 0%, #B30E19 60%, #7A0A12 100%)',
        'radial-spotlight': 'radial-gradient(circle at center, rgba(217,15,30,0.35) 0%, rgba(122,10,18,0.15) 45%, transparent 70%)',
      },
      boxShadow: {
        'crimson-glow': '0 0 35px -5px rgba(217, 15, 30, 0.45)',
        'crimson-glow-lg': '0 0 65px -5px rgba(217, 15, 30, 0.55)',
        'crimson-subtle': '0 4px 20px -2px rgba(217, 15, 30, 0.25)',
      },
      letterSpacing: {
        nav: '0.12em',
      },
      animation: {
        'pulse-fast': 'pulse 1.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
