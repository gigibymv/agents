/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        retro: {
          bg: '#fdfcf0',
          teal: '#00a89c',
          pink: '#ff6b6b',
          mustard: '#f0a500',
        }
      }
    },
  },
  plugins: [],
}
