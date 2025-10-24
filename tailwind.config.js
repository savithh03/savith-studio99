/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        glass: "#0b1020"
      },
      backgroundImage: {
        'radial-dark': 'radial-gradient(closest-side at 20% 10%, rgba(78,83,117,0.08), transparent 10%), radial-gradient(closest-side at 90% 90%, rgba(130,81,255,0.06), transparent 8%)'
      }
    }
  },
  plugins: []
}
