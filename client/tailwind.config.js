/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        rubik: ['Rubik', 'sans-serif'],
        'league-spartan': ['League Spartan', 'sans-serif'],
      },
      colors: {
        primary: '#5938CC',
        danger: '#ff0000',
        light: '#f2f2f2',
        gray: "#656565"
      },
    },
  },
  plugins: [],
}
