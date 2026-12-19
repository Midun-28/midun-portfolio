/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emeraldLuxe: {
          950: '#042018',
          900: '#062C22',
          850: '#07382B',
          800: '#084031', // Main Signature Emerald Majlis Green
          700: '#0C5440',
          600: '#136A52',
          500: '#1C8265',
          100: '#DCE9E3',
        },
        cream: {
          50: '#FFFFFF',
          100: '#FFFBF5',
          150: '#FDF3E7', // Warm Peach/Ivory Canvas from screenshots 2 & 4
          200: '#F7E9D7',
          300: '#EAD8C3',
          400: '#D4BFA8',
        },
        apricot: {
          100: '#FFF1DB',
          200: '#FFE0B5',
          300: '#F9CC8D',
          400: '#F2B86B', // Warm Champagne/Apricot Sheen Accent
          500: '#E59D47',
          600: '#C97E2B',
          700: '#A15F1A',
        },
        charcoal: {
          900: '#181A18',
          800: '#272926',
          700: '#45433E',
          600: '#645F57',
          500: '#857F75',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Serif Tamil"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'luxe-sm': '0 6px 24px rgba(6, 44, 34, 0.07)',
        'luxe-md': '0 14px 40px rgba(6, 44, 34, 0.12)',
        'luxe-lg': '0 24px 64px rgba(4, 32, 24, 0.25)',
        'gold-glow': '0 8px 28px rgba(242, 184, 107, 0.42)',
        'gold-soft': '0 4px 18px rgba(229, 157, 71, 0.28)',
      },
    },
  },
  plugins: [],
}
