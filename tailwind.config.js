/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        bebas: ["Bebas Neue", "cursive"],
        montserrat: ["Montserrat", "sans-serif"]
      },
      colors: {
        brand: "#00D9A6", // Example brand color
      },
    },
  },
  plugins: [],
};


