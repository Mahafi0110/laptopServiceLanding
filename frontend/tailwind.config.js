/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#060a14',
          900: '#0a1020',
          800: '#0f172e',
          700: '#16223f',
          600: '#1e2d4d',
          500: '#2a3d63',
        },
      },
    },
  },
  plugins: [],
};
