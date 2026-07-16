/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#180F2B',
          light: '#241736',
        },
        plum: {
          50: '#F4EEFB',
          100: '#E5D5F5',
          200: '#C6A6E6',
          300: '#A377D2',
          400: '#7C4FB0',
          500: '#5A3389',
          600: '#43266B',
          700: '#341D54',
          800: '#271541',
          900: '#1B0F30',
        },
        gold: {
          50: '#FDF8EC',
          100: '#F8EBC7',
          200: '#F0D48D',
          300: '#E7BE6E',
          400: '#D9A94E',
          500: '#C4913A',
          600: '#A2762C',
        },
        cream: '#FBF6EC',
        parchment: '#F5EEE0',
      },
      fontFamily: {
        display: ['"Fraunces"', 'ui-serif', 'Georgia', 'serif'],
        body: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(24, 15, 43, 0.35)',
        card: '0 10px 30px -10px rgba(24, 15, 43, 0.25)',
        gold: '0 10px 30px -8px rgba(217, 169, 78, 0.45)',
      },
      backgroundImage: {
        'plum-gradient': 'linear-gradient(135deg, #341D54 0%, #1B0F30 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F0D48D 0%, #C4913A 100%)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 12s ease-in-out infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'reveal': 'reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(4deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: 0.3, transform: 'scale(0.9)' },
          '50%': { opacity: 1, transform: 'scale(1.15)' },
        },
        reveal: {
          '0%': { opacity: 0, transform: 'translateY(28px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
