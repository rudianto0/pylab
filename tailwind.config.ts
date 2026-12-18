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
        brand: {
          DEFAULT: "#3B5BDB",
          hover: "#364FC7",
          tint: "#EDF2FF",
          dark: "#748FFC",
        },
        sky: {
          DEFAULT: "#2B6CB0",
          hover: "#2C5282",
          tint: "#EBF4FF",
        },
        ai: {
          DEFAULT: "#4C51BF",
          hover: "#434190",
          tint: "#EEF0FF",
        },
        gold: {
          DEFAULT: "#C27803",
          text: "#9A5B04",
          tint: "#FEF7E6",
        },
        success: {
          DEFAULT: "#1E7E5A",
          hover: "#166547",
          tint: "#ECFDF5",
        },
        coral: {
          DEFAULT: "#C53030",
          hover: "#9B2C2C",
          tint: "#FFF5F5",
        },
        ink: "#1E293B",
        muted: "#526075",
        locked: "#E2E8F0",
        canvas: "#F4F6F9",
        surface: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
