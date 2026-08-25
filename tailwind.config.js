/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FDF6EC',
          200: '#F7EBDC',
          300: '#EED6BC',
          900: '#3E2723',
        },
        blush: {
          50: '#FFF5F5',
          100: '#FBE2E0',
          200: '#F4C7C3',
          300: '#E89E98',
          500: '#D9736A',
        },
        honey: {
          100: '#F5E3D3',
          300: '#E4B68D',
          400: '#DDA15E',
          500: '#C08552',
          600: '#A36836',
          900: '#3E2723',
        },
        chocolate: {
          500: '#6D4C41',
          700: '#4E342E',
          800: '#5C3A21',
          900: '#3E2723',
          950: '#261714',
        },
        gold: {
          300: '#F4D068',
          400: '#E9C46A',
          500: '#D4AF37',
          600: '#B89320',
          700: '#947313',
        }
      },
      fontFamily: {
        serif: ['Fraunces', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['Poppins', 'Quicksand', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(62, 39, 35, 0.06)',
        'soft-lg': '0 14px 40px rgba(62, 39, 35, 0.10)',
        'hover': '0 20px 45px rgba(62, 39, 35, 0.14)',
        'glow': '0 0 25px rgba(244, 199, 195, 0.6)',
        'gold-glow': '0 6px 25px rgba(212, 175, 55, 0.35)',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.03)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 4s ease-in-out infinite',
        'float': 'float 5s ease-in-out infinite',
        'slide-up': 'slide-up 0.4s ease-out forwards',
      }
    },
  },
  plugins: [],
}
