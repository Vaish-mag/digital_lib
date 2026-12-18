/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        khadi: {
          bg: '#F6EBD5',
          surface: '#FFF8E9',
          dark: '#3D3019',
          gold: '#C69B42',
          olive: '#66603A',
          border: '#D9C8A5',
          muted: '#5D5137',
          ink: '#2A200F',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif Devanagari"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
