/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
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
    },
  },
  plugins: [],
}