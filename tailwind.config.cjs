module.exports = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        octaBlue: "#0f172a", // dark-blue base
        accentBlue: "#2563eb", // bright blue
        octaAqua: "#06b6d4",
      },
    }
  },
  plugins: []
};