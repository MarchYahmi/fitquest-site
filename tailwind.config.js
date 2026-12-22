/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        chalk: '#F3F4F1',
        ink: '#0E1215',
        concrete: '#CDD2CC',
        signal: '#2438F5',
        moss: '#3C5A3E',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
