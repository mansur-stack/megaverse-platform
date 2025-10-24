/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        megablue: '#3b82f6',
        megapurple: '#7c3aed'
      },
      backgroundImage: {
        'mega-gradient': 'linear-gradient(90deg, #7c3aed 0%, #3b82f6 100%)'
      }
    }
  },
  plugins: []
}
