/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15343b',
        teal: { 50: '#eff8f7', 100: '#d8eeeb', 500: '#218477', 600: '#176e65', 700: '#14564f' },
        sand: '#f7f5ef'
      },
      boxShadow: { soft: '0 12px 36px rgba(21,52,59,.08)' }
    }
  },
  plugins: []
}