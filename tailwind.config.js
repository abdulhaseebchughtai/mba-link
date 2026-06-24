/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#0F4C81', light: '#1A6BB5' },
        secondary: { DEFAULT: '#2E86DE' },
        background: '#F8FAFC',
        surface: '#FFFFFF',
        text: { DEFAULT: '#0F172A', secondary: '#64748B', muted: '#94A3B8' },
        border: '#E2E8F0',
      },
      borderRadius: {
        DEFAULT: '16px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};
