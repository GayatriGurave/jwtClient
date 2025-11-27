/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",               // ✅ needed for Vite
    "./src/**/*.{js,jsx,ts,tsx}"  // ✅ scan all React component files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
