/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#0f172a',
        accent: '#3b82f6',
        light: '#f8fafc',
        border: '#cbd5e1',
      },
    },
  },
  plugins: [],
}
