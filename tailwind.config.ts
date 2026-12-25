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
        obsidian: {
          950: "#08080A",
          900: "#0B0C0E",
          800: "#141312",
          700: "#1E1B16",
        },
        gold: {
          100: "#FFF6C8",
          200: "#FCE38A",
          300: "#F4C44E",
          400: "#DDA42E",
          500: "#C2881A",
          600: "#9A660E",
          700: "#6B4408",
        },
        burgundy: {
          500: "#B87A18",
          600: "#8A560B",
          700: "#543306",
        },
        ivory: {
          50: "#FFFDF7",
          100: "#F7EFE0",
          200: "#E3D3B3",
        },
      },
      fontFamily: {
        display: ["'Cinzel Decorative'", "'Cormorant Garamond'", "Georgia", "serif"],
        serif: ["'Cormorant Garamond'", "Georgia", "Cambria", "serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #FFF6C8 0%, #F4C44E 42%, #C2881A 78%, #8A560B 100%)",
        "velvet-radial":
          "radial-gradient(circle at 50% 0%, rgba(244, 196, 78, 0.16), transparent 60%)",
      },
      boxShadow: {
        gold: "0 0 38px -6px rgba(244, 196, 78, 0.42)",
        "gold-lg": "0 18px 55px -10px rgba(244, 196, 78, 0.32)",
      },
      animation: {
        "shimmer-slow": "shimmer 4.5s linear infinite",
        "float-gentle": "floatGentle 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floatGentle: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
