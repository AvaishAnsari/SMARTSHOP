/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./views/**/*.ejs",
    "./public/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0f172a",
        darker: "#020617"
      }
    },
  },
  plugins: [],
}
