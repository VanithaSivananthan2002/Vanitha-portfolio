import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#faf6f3",
          100: "#f2e9e1",
          200: "#e5d2c3",
          300: "#d2b29b",
          400: "#bc8b6c",
          500: "#9f6a4b",
          600: "#6f4e37",
          700: "#5a3d2a",
          800: "#473022",
          900: "#352319",
          DEFAULT: "#6F4E37",
        },
        secondary: {
          50: "#f8f4f0",
          100: "#efe7df",
          200: "#dfd0c1",
          300: "#c8b099",
          400: "#a8876d",
          500: "#85644d",
          600: "#634937",
          700: "#493528",
          800: "#2b1f18",
          900: "#16100c",
          DEFAULT: "#16100C",
        },
        accent: {
          50: "#fdf6f2",
          100: "#fbe9df",
          200: "#f5d0bd",
          300: "#eab094",
          400: "#e08e6d",
          500: "#c06c47",
          600: "#a65535",
          700: "#87432a",
          800: "#6e3824",
          900: "#592e1f",
          DEFAULT: "#C06C47",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Poppins", "sans-serif"],
        display: ["var(--font-poppins)", "Poppins", "Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        gradient: "gradient 8s ease infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      backgroundImage: {
        "radial-gradient": "radial-gradient(var(--tw-gradient-stops))",
        "conic-gradient": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-glow": "radial-gradient(circle at 50% 30%, rgba(192, 108, 71, 0.16), transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
