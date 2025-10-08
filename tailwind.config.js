/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  extend: {
    colors: {
      brand: {
        maroon: "#8B0000",
        gold: "#FFA500",
        yellow: "#FFD700",
        cream: "#FAF3E0",
        slate: "#4F4F4F",
      },
    },
    fontFamily: {
      heading: ['"Playfair Display"', "serif"],
      body: ['"Poppins"', "sans-serif"],
      cta: ['"Montserrat SemiBold"', "sans-serif"],
    },
  },
  plugins: [],
};
