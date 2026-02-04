import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf5f0',
          100: '#f4e9dc',
          200: '#e8d1b8',
          300: '#dab38e',
          400: '#cd9564',
          500: '#c57b47',
          600: '#b7653b',
          700: '#984f32',
          800: '#7a402e',
          900: '#643527',
        },
        accent: {
          50: '#f5f3f0',
          100: '#e8e3dc',
          200: '#d4c9bc',
          300: '#b9a896',
          400: '#a08c78',
          500: '#8b7562',
          600: '#6f5d4f',
          700: '#5a4a41',
          800: '#4c3f38',
          900: '#423831',
        },
      },
      fontFamily: {
        serif: ['serif'],
        sans: ['sans-serif'],
      },
      animation: {
        'slow-zoom': 'slowZoom 20s ease-in-out infinite',
      },
      keyframes: {
        slowZoom: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
