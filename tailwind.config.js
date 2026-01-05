module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: "#2563EB",      // primary blue
        brandDark: "#1E40AF",
        muted: "#6B7280",
        surface: "#F9FAFB",
      },
    },
  },
  plugins: [],
};
