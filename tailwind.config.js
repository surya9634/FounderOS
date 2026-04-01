/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  corePlugins: {
    preflight: false, // EXTREMELY IMPORTANT: prevents tailwind from destroying the custom index.css styling
  },
  theme: {
    extend: {},
  },
  plugins: [],
}
