/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        scp: {
          dark: '#0a0a0a',
          red: '#c41e3a',
          gold: '#d4af37',
          slate: '#2a2a3e',
        }
      }
    },
  },
  plugins: [],
}
