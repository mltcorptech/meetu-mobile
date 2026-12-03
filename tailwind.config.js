/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: '#FF5B70',
        'brand-soft': '#FFE8EC',
        ink: '#202B40',
        muted: '#667085',
        background: '#FAF9FC',
        surface: '#FFFFFF',
        border: '#E7E8EE',
        subtle: '#F2F2F6',
        'background-dark': '#10131B',
        'surface-dark': '#191D27',
        'ink-dark': '#F3F4F8',
        'muted-dark': '#A4ABBA',
        'border-dark': '#2A3040',
        'subtle-dark': '#222735',
        'brand-soft-dark': '#39232A',
      },
    },
  },
  plugins: [],
}
