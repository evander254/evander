/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-main': '#070716',
        'bg-soft': '#12122a',
        'card': '#12122a',
        'accent': '#00e5ff',
        'text-muted': '#b6b6d8',
      },
    },
  },
  plugins: [],
}
