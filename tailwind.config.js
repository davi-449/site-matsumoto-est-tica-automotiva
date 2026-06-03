/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          900: '#070809',
          DEFAULT: '#0B0C0E',
          light: '#121418'
        },
        carbon: {
          800: '#17191F',
          DEFAULT: '#1A1C23',
          light: '#242731'
        },
        carmine: {
          light: '#FF3344',
          DEFAULT: '#E61F2B',
          dark: '#B50E17'
        },
        titanium: {
          dark: '#6B7280',
          DEFAULT: '#9CA3AF',
          light: '#F3F4F6'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif']
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(0, 0, 0, 0.7)',
        'glow-red': '0 0 15px rgba(230, 31, 43, 0.4)',
        'glow-white': '0 0 15px rgba(255, 255, 255, 0.1)',
      }
    },
  },
  plugins: [],
}
