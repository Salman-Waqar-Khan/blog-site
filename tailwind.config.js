/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { display: ['DM Serif Display', 'serif'], sans: ['DM Sans', 'sans-serif'] }, colors: { paper: '#f7f6f2', ink: '#20231f', moss: '#697b5a', clay: '#bd7658' }, boxShadow: { soft: '0 12px 34px rgba(33,39,30,.07)' } } },
  plugins: [],
}
