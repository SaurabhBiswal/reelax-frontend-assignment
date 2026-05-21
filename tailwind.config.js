/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#2563eb', // Standard blue-600
          600: '#1d4ed8', 
          DEFAULT: '#2563eb',
        },
        slate: {
          800: '#1e293b',
          900: '#0f172a',
        },
        custom: {
          bg: '#f8f9fa', // Light gray background
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'figma-sm': '4px',
        'figma-md': '8px',
        'figma-lg': '12px',
      }
    },
  },
  plugins: [],
}
