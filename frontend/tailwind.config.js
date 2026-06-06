/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0f172a', // deep navy
          card: '#1e293b',     // slate card
        },
        border: {
          DEFAULT: '#334155', // slate border
        },
        accent: {
          saffron: '#f97316', // India flag saffron
          indigo: '#6366f1',  // indigo secondary
          emerald: '#10b981', // green tertiary
          amber: '#f59e0b',   // amber warnings/tips
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
      }
    },
  },
  plugins: [],
}
