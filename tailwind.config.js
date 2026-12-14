/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        alabaster: '#F3EDE2',
        charcoal: '#1C1917',
        muted: '#57534E',
        champagne: '#B48A3E',
        'champagne-light': '#D4B475',
        'champagne-dark': '#8F6B29',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px -8px rgba(28, 25, 23, 0.08)',
        'glass-lg': '0 20px 48px -12px rgba(28, 25, 23, 0.12)',
      },
    },
  },
  plugins: [],
};
