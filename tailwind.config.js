/** @type {import('tailwindcss').Config} */
export default {
  prefix: 'tw-',
  corePlugins: { preflight: false },
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { navy: '#102b55', blue: '#1769aa', pale: '#edf6fc' }
      },
      fontFamily: { sans: ['DM Sans', 'sans-serif'] }
    }
  },
  plugins: [],
}
