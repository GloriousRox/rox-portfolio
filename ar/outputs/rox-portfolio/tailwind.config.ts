import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        matte: "#090909",
        graphite: "#111318",
        cyanGlow: "#35f3ff",
        electric: "#2275ff",
        violetGlow: "#8a5cff"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "Space Grotesk", "Inter", "sans-serif"]
      },
      boxShadow: {
        premium: "0 24px 90px rgba(0, 132, 255, 0.18)",
        glow: "0 0 36px rgba(53, 243, 255, 0.28)"
      }
    }
  },
  plugins: []
};

export default config;
