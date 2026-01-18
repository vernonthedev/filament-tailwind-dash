const colors = require('tailwindcss/colors')

module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
        colors: {
            danger: colors.rose,
            primary: colors.amber,
            success: colors.green,
            warning: colors.amber,
        },
        fontFamily: {
            sans: ['DM Sans', 'sans-serif'],
        },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};