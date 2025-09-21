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
        indian: {
          saffron: '#FF6B35',
          gold: '#D4AF37',
          deepRed: '#8B0000',
          royalBlue: '#4169E1',
          forestGreen: '#228B22',
          warmBrown: '#8B4513',
          cream: '#F5F5DC',
          maroon: '#800000',
        },
        craft: {
          primary: '#FF6B35',
          secondary: '#D4AF37',
          accent: '#8B0000',
          background: '#F5F5DC',
          text: '#2C1810',
          muted: '#8B4513',
        }
      }
    },
  },
  plugins: [],
}
