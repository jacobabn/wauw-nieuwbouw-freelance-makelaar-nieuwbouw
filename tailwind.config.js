/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6b1d2a',
        secondary: '#b8a160',
        accent: '#8b3a1e',
        background: '#fefcf6',
        text: '#3d1c20',
        'on-primary': '#ffffff',
        'on-secondary': '#ffffff',
      },
      fontFamily: {
        heading: ['Manrope', 'serif'],
        body: ['Crimson Pro', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
