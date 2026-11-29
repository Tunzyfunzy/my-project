/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-light-green': '#FDFFFC',
        'custom-light-blue': '#E3ecfb',
        lilac: {
          50: '#faf7fc',  // Lightest lilac
          100: '#f3edfa',
          200: '#e3d5f5',
          300: '#cbb5ec',
          400: '#b494e3', // Lighter lilac
          500: '#9c74db', // Default lilac
          600: '#825cb7', // Slightly darker
          700: '#64458a', // Dark lilac
          800: '#46315d', // Very dark lilac
          900: '#281e30', // Darkest lilac
        },
      },
      fontFamily: {
        'calibre-medium': ['Calibre Medium', 'sans-serif'],
        'calibre-regular': ['Calibre Regular', 'sans-serif'],
        'calibre-bold': ['Calibre Bold', 'sans-serif'],
        'calibre-semibold': ['Calibre Semibold', 'sans-serif'],
        'calibre-thin': ['Calibre Thin', 'sans-serif'], 
        'cabin-medium': ['CabinCondensed Medium', 'sans-serif'],
        'cabin-regular': ['CabinCondensed Regular', 'sans-serif'],
        'cabin-bold': ['CabinCondensed Bold', 'sans-serif'],
        'cabin-semibold': ['CabinCondensed Semibold', 'sans-serif'],
        'viet-medium': ['BeVietnamPro Medium', 'sans-serif'],
        'viet-regular': ['BeVietnamPro Regular', 'sans-serif'],
        'viet-bold': ['BeVietnamPro Bold', 'sans-serif'],
        'viet-semibold': ['BeVietnamPro Semibold', 'sans-serif'], // Add Calibre Bold
      },
      
      backgroundImage: {
        'custom-gradient':'linear-gradient(90deg, hsla(213, 62%, 45%, 1) 0%, hsla(203, 89%, 71%, 1) 79%, hsla(0, 0%, 96%, 1) 100%)',
      }
    },
  },
  presets: [require("@relume_io/relume-tailwind")],
  plugins: [],
}