/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zeba: {
          // Luxury Burgundy + Purple Palette with Gold
          primaryPink: '#B85A72',
          brightPink: '#800020',
          deepPink: '#5C0017',
          pink: '#800020',
          hotPink: '#800020',
          magenta: '#800020',
          deepMagenta: '#5C0017',
          softPink: '#FBECEE',
          blush: '#FDF7F8',

          // Packaging Plum & Deep Purple
          purple: '#805A82',
          plum: '#805A82',
          deepPurple: '#5F3F68',
          darkPurple: '#38283D',
          darkText: '#38283D',
          mutedPlum: '#735275',
          lightPurple: '#F4EDF6',
          softPurple: '#EFE7F2',

          // Backward compatibility mappings
          navy: '#5F3F68',
          darkNavy: '#38283D',
          deepNavy: '#4A2F52',
          navyMuted: '#805A82',
          lavender: '#805A82',
          lightLavender: '#F4EDF6',
          waffleLilac: '#EFE7F2',

          // Packaging Gold Foil Wordmark & Accents
          gold: '#D9B62F',
          lightGold: '#FDF5D6',
          darkGold: '#B5941E',

          // Backgrounds & Surfaces
          bgRose: '#FDF7F8',
          bgSoft: '#FDF7F8',
          surfaceWhite: '#FFFFFF'
        },
        brand: {
          pink: '#800020',
          primaryPink: '#B85A72',
          brightPink: '#800020',
          deepPink: '#5C0017',
          softPink: '#FBECEE',
          blush: '#FDF7F8',
          roseBg: '#FDF7F8',

          purple: '#805A82',
          plum: '#805A82',
          deepPurple: '#5F3F68',
          darkPurple: '#38283D',
          darkText: '#38283D',
          mutedPlum: '#735275',
          lightPurple: '#F4EDF6',

          gold: '#D9B62F',
          lightGold: '#FDF5D6',
          accentGold: '#B5941E',

          // Aliases
          navy: '#5F3F68',
          darkNavy: '#38283D',
          deepNavy: '#4A2F52',
          lavender: '#805A82'
        },
        burgundy: {
          50: '#FDF7F8',
          100: '#FBECEE',
          200: '#F2D0D7',
          300: '#E2A4B2',
          400: '#C96D82',
          500: '#A63A54',
          600: '#800020',
          700: '#6B001B',
          800: '#5C0017',
          900: '#470012',
          950: '#2E000B',
        }
      },
      fontFamily: {
        sans: ['"Lora"', 'Georgia', 'serif'],
        display: ['"Cinzel"', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        brand: ['"Cinzel"', 'serif'],
        serif: ['"Lora"', 'Georgia', 'serif'],
        heading: ['"Cinzel"', 'serif']
      },
      boxShadow: {
        'brand': '0 10px 30px -10px rgba(128, 0, 32, 0.25)',
        'brand-lg': '0 20px 40px -15px rgba(95, 63, 104, 0.20)',
        'magenta-glow': '0 0 25px rgba(128, 0, 32, 0.35)',
        'gold-glow': '0 0 20px rgba(217, 182, 47, 0.35)',
        'purple-glow': '0 0 20px rgba(95, 63, 104, 0.25)',
        'lavender-glow': '0 0 20px rgba(128, 90, 130, 0.25)'
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      }
    },
  },
  plugins: [],
}
