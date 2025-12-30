/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00d4ff', // Electric Cyan
          dark: '#00a0c0',
        },
        background: {
          DEFAULT: '#1a1a2e', // Deep Space Blue
          glass: 'rgba(255, 255, 255, 0.1)',
        },
        surface: {
          DEFAULT: '#16213e',
          glass: 'rgba(255, 255, 255, 0.05)',
        }
      },
      fontFamily: {
        sans: ['"SF Pro Display"', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        xl: '24px',
      }
    },
  },
  plugins: [],
}