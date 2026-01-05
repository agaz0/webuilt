module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
  extend: {
    colors: {
      brand: "#7C3AED",       // purple-600
      brandDark: "#5B21B6",   // purple-800
      brandLight: "#EDE9FE",  // purple-100 (for badges)
      muted: "#6B7280",

      darkBg: "#0B0F19",
      darkSurface: "#111827",
      darkText: "#E5E7EB",
      darkMuted: "#9CA3AF",
    },
  },
},

  plugins: [],
};
