/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#0e0e10",
        panel: "#17171a",
        panel2: "#1d1d21",
        snow: "#f4f1ea",
        soft: "#b4b0a8",
        mute: "#85827b",
        hair: "rgba(255,255,255,0.08)",
        gold: { DEFAULT: "#d4a94f", light: "#e3c27a", soft: "#f0dcae", deep: "#a8822c" },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1160px" },
    },
  },
  plugins: [],
};
