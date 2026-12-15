/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/superadmin/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0F172A',
          900: '#0F172A',
          850: '#0F172A',
          800: '#0F172A',
          700: '#E2E8F0',
          600: '#475569',
        },
        cyan: {
          300: '#EEF2FF',
          400: '#4F46E5',
          500: '#4F46E5',
          accent: '#4F46E5',
        },
        electric: {
          400: '#EEF2FF',
          500: '#4F46E5',
          600: '#4F46E5',
          700: '#4338CA',
        },
        purple: {
          400: '#EEF2FF',
          500: '#4F46E5',
          600: '#4338CA',
          glow: '#4338CA',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px -5px rgba(79, 70, 229, 0.25)',
        'glow-blue': '0 0 30px -5px rgba(79, 70, 229, 0.28)',
        'glow-purple': '0 0 30px -5px rgba(67, 56, 202, 0.25)',
        'card-glow': '0 10px 30px 0 rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(79, 70, 229, 0.14)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '0.4' },
        }
      }
    },
  },
  plugins: [],
}
