/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ledger: {
          bg: '#F8F5EF',
          text: '#2E2A25',
          muted: '#7A7265',
          income: '#5F7A5F',
          expense: '#B0553D',
          gold: '#C9A05C',
          border: '#E8E2D5',
        }
      },
      fontFamily: {
        serif: ['Lora', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
