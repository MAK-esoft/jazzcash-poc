/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#ED1C24',
          50: '#FDEBEC',
          100: '#FAD4D5',
          200: '#F4A6A8',
          600: '#D0121A',
          700: '#A80E14',
        },
        gold: {
          DEFAULT: '#F6A51F',
          bright: '#FFCB05',
          600: '#DD8E0B',
          soft: '#FEF3DD',
        },
        ink: '#141414',
        charcoal: '#2A2A2A',
        muted: '#6B7280',
        surface: '#FFFFFF',
        soft: '#F6F7F9',
        line: '#ECECEC',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.06)',
        cta: '0 8px 24px rgba(225,27,34,0.28)',
      },
    },
  },
  plugins: [],
};
