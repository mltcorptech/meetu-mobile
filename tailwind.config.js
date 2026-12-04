/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: '#2B5D8A',
        'brand-soft': '#DCE8F1',
        ink: '#303030',
        muted: '#777777',
        background: '#EAEAEA',
        surface: '#FFFFFF',
        border: '#E0E0E0',
        subtle: '#EDF2F6',
        'background-dark': '#101A26',
        'surface-dark': '#1A2938',
        'ink-dark': '#EAF1F7',
        'muted-dark': '#A3A3A3',
        'border-dark': '#304254',
        'subtle-dark': '#223342',
        'brand-soft-dark': '#263F54',
      },
    },
  },
  plugins: [],
}
