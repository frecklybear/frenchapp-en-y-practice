/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#5B3CC4",
          secondary: "#3A7BFF",
          success: "#22C55E",
          danger: "#EF4444",
          canvas: "#FAF7F2",
          text: "#1F2937",
          muted: "#6B7280",
        },
      },
      boxShadow: {
        card: "0 10px 30px rgba(91, 60, 196, 0.08)",
      },
    },
  },
  plugins: [],
};
