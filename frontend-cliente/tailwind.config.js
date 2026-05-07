/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#ff4d4f',
        accent: '#ff8a00',
      },
      boxShadow: {
        soft: '0 14px 30px -16px rgba(17, 24, 39, 0.35)',
      },
    },
  },
  plugins: [],
}

