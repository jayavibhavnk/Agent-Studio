import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brutYellow: "#FFE566",
        brutPink: "#FF6B9D",
        brutBlue: "#6BC5FF",
        brutGreen: "#7FE5A2",
        brutOrange: "#FFA64D",
        brutPurple: "#B388FF",
        brutRed: "#FF6B6B",
        brutCream: "#FFF8E7",
        brutDark: "#1A1A2E",
      },
      borderWidth: {
        "3": "3px",
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #1A1A2E",
        "brutal-lg": "6px 6px 0px 0px #1A1A2E",
        "brutal-xl": "8px 8px 0px 0px #1A1A2E",
        "brutal-hover": "2px 2px 0px 0px #1A1A2E",
      },
      fontFamily: {
        mono: ["'Space Mono'", "monospace"],
        sans: ["'Space Grotesk'", "sans-serif"],
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in": "slideIn 0.3s ease-out",
        "pop-in": "popIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateX(-20px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        popIn: {
          "0%": { transform: "scale(0)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
