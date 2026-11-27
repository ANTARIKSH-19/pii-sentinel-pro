module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0a0f24',
        indigo: '#4f46e5',
        violet: '#7c3aed',
        gray: {
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#71717a',
          600: '#52525b',
          700: '#3f3f46',
          800: '#262626',
          900: '#171717',
        },
      },
    },
  },
  plugins: [],
};