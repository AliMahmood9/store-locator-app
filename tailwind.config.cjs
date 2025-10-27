/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          'bg-900': '#0F172A',
          'card-800': 'rgba(255,255,255,0.04)',
          accent: '#00E5FF',
          coral: '#FF6B6B'
        },
        fontFamily: {
          display: ['Inter', 'ui-sans-serif', 'system-ui']
        }
      }
    },
    plugins: []
  };
  