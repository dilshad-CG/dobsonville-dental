import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Brand design tokens
        brand: {
          DEFAULT: "#0F4C81", // Primary Blue
          50: "#eef5fb",
          100: "#d6e6f4",
          200: "#aecde9",
          300: "#7eaedb",
          400: "#4f8ccb",
          500: "#2f6fb3",
          600: "#1e5793",
          700: "#0F4C81",
          800: "#0d3e69",
          900: "#0b3055",
          950: "#071f37",
        },
        teal: {
          DEFAULT: "#00A8A8", // Dental Teal
          50: "#e6fafa",
          100: "#bff2f2",
          200: "#80e6e6",
          300: "#40d9d9",
          400: "#00c2c2",
          500: "#00A8A8",
          600: "#008c8c",
          700: "#017070",
          800: "#055959",
          900: "#094a4a",
        },
        ink: "#1F2937", // Dark Gray
        mist: "#F8FAFC", // Light Gray
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(15, 76, 129, 0.12)",
        card: "0 12px 40px -12px rgba(15, 76, 129, 0.18)",
        glow: "0 0 0 1px rgba(0, 168, 168, 0.18), 0 18px 50px -16px rgba(0, 168, 168, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
