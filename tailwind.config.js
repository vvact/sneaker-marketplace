/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}",
    "./src/pages/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FF4C29",   // main orange (brand color)
          light: "#FFA27B",     // lighter shade for hover states
          dark: "#C33A1F",      // darker tone for buttons
        },
        neutral: {
          light: "#f5f5f5",     // light gray backgrounds
          medium: "#e5e7eb",    // borders or muted elements
          dark: "#1a1a1a",      // text and dark backgrounds
        },
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};


