/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}", "./App.jsx"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Maven Pro", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
