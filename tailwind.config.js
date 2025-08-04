/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // Pastikan semua file di folder app disertakan
    "./components/**/*.{js,ts,jsx,tsx}", // Komponen di folder components
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1D4ED8", // Sesuaikan dengan tema IMMIG
        secondary: "#9333EA",
      },
    },
  },
  plugins: [],
};
