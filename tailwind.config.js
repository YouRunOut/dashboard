import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sidebar-bg': '#171717',
        'panel-bg': '#1E1E1E',
        'active-green': '#2DFF93',
        'expense-blue': '#67E6FF',
        'profit-green': '#2DFF93',
        'text-primary': '#FFFFFF',
        'text-secondary': '#FFFFFF4D',
        'hover-bg': '#292929',
        'indicator-negative': '#ED5050',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  darkMode: "class",
  plugins: [heroui()]
};