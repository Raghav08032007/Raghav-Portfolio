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
        accent: {
          light: '#F2C14E',
          DEFAULT: '#D4AF37',
          dark: '#A6841F',
        },
        velvet: {
          DEFAULT: '#3A0E0E',
          light: '#5C1818',
        },
        background: {
          light: '#EDE6D6',
          DEFAULT: '#0B0A08',
          dark: '#080705',
        },
        surface: {
          light: '#FFFCF5',
          DEFAULT: '#15120D',
          dark: '#110E0A',
        },
        bone: '#F3ECE0',
        ash: '#8C8478',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        slate: '0.35em',
      },
      backgroundImage: {
        'spotlight': 'radial-gradient(circle at center, rgba(212,175,55,0.18), transparent 60%)',
        'vignette': 'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.85) 100%)',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '92%': { opacity: '1' },
          '93%': { opacity: '0.82' },
          '94%': { opacity: '1' },
          '96%': { opacity: '0.9' },
          '97%': { opacity: '1' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%': { transform: 'translate(-2%,-3%)' },
          '20%': { transform: 'translate(-4%,2%)' },
          '30%': { transform: 'translate(2%,-4%)' },
          '40%': { transform: 'translate(-2%,5%)' },
          '50%': { transform: 'translate(-4%,2%)' },
          '60%': { transform: 'translate(3%,0)' },
          '70%': { transform: 'translate(0,3%)' },
          '80%': { transform: 'translate(-3%,0)' },
          '90%': { transform: 'translate(2%,2%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        riseIn: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        flicker: 'flicker 6s infinite',
        grain: 'grain 1s steps(1) infinite',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
