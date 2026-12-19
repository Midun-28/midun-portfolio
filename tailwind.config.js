/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          50: '#FFFFFF',
          100: '#F8F8F5',
          150: '#F3F3EE',
          200: '#ECECE5',
          300: '#E2E2DA',
          400: '#C8CABF',
        },
        olive: {
          50: '#F4F5EF',
          100: '#E6E9DC',
          200: '#D0D5BC',
          300: '#AEB68F',
          400: '#8E9768',
          500: '#788154', // Primary editorial sage/olive green from template
          600: '#646C44',
          700: '#4F5636',
          800: '#3D422A',
          900: '#2A2E1E',
        },
        ink: {
          950: '#141513',
          900: '#1F201D',
          800: '#2D2F2A',
          700: '#454740',
          600: '#5D6057',
          500: '#7A7C73',
          400: '#9A9C92',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Serif Tamil"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'editorial-sm': '0 4px 20px rgba(31, 32, 29, 0.05)',
        'editorial-md': '0 12px 35px rgba(31, 32, 29, 0.08)',
        'editorial-lg': '0 24px 60px rgba(31, 32, 29, 0.11)',
        'olive-sm': '0 8px 24px rgba(120, 129, 84, 0.22)',
      },
    },
  },
  plugins: [],
}
