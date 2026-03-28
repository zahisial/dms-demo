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
          primary: {
            50: '#d5eef7',
            100: '#92d6e3',
            200: '#08bed5',
            300: '#06a8bd',
            400: '#0592a5',
            500: '#03778d',
            600: '#026575',
            700: '#02535d',
            800: '#014045',
            900: '#012d32',
          },
        },
      },
    },
    plugins: [],
  }