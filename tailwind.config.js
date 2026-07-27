/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        navy:    "#17164D",
        cyan:    "#00D9E8",
        magenta: "#D900C8",
        "off-white": "#F7F7FC",
        "light-gray": "#EDEDF5",
        muted:   "#6B6A8A",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body:    ["'Inter'", "sans-serif"],
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #00D9E8 0%, #D900C8 100%)",
        "gradient-brand-v": "linear-gradient(180deg, #00D9E8 0%, #D900C8 100%)",
      },
      boxShadow: {
        "cyan-glow":    "0 8px 32px rgba(0, 217, 232, 0.25)",
        "magenta-glow": "0 8px 32px rgba(217, 0, 200, 0.25)",
        "navy-soft":    "0 8px 32px rgba(23, 22, 77, 0.12)",
      },
    },
  },
  plugins: [],
};
