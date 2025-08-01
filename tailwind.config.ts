/* eslint-disable quotes */
import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "custom-gradient":
          "linear-gradient(214deg, rgba(216, 60, 0, 0.50) 2.21%, rgba(216, 60, 0, 0.10) 38.36%, rgba(216, 60, 0, 0.10) 98.86%)",
        "light-dark": 'url("/assets/light-dark.svg")',
        "arrow-up-right": 'url("/assets/arrow-up-right.svg")',
        "arrow-up-right-beige": 'url("/assets/arrow-up-right-beige.svg")',
        "card-1-img-1": 'url("/images/graphic-card-1/montly-limite-1.svg")',
        "card-1-img-2": 'url("/images/graphic-card-1/montly-limite-2.svg")',
        "card-1-img-3": 'url("/images/graphic-card-1/montly-limite-3.svg")',
        "card-1-img-4": 'url("/images/graphic-card-1/montly-limite-4.svg")',
        "card-1-img-5": 'url("/images/graphic-card-1/montly-limite-5.svg")',
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      animation: {
        marquee: "marquee 10s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
