/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7c0a02',      // Trabzonspor claret (bordo)
          light: '#9a0e06',       // Açık bordo
          dark: '#5c0701',        // Koyu bordo
        },
        accent: {
          DEFAULT: '#64748b',     // slate-500 - bordo ile uyumlu, sakin
          light: '#94a3b8',       // slate-400
          dark: '#475569',        // slate-600
        }
      },
    },
  },
  plugins: [],
}


