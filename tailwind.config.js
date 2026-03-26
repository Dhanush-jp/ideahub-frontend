/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f1faf7',
          100: '#d4f2e8',
          300: '#7ad9bb',
          500: '#1db383',
          700: '#0f7e5c',
          900: '#0a4f3b'
        }
      },
      boxShadow: {
        soft: '0 8px 28px rgba(14, 38, 31, 0.15)',
      }
    },
  },
  plugins: [],
};
