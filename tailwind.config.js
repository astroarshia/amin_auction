/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        vazir: ['Vazir', 'sans-serif']
      },
      keyframes: {
        hue: {
          '0%': { filter: 'hue-rotate(0deg)' },
          '50%': { filter: 'hue-rotate(40deg)' },
          '100%': { filter: 'hue-rotate(0deg)' }
        }
      },
      animation: {
        'hue-anim': 'hue 8s linear infinite'
      }
    }
  },
  plugins: []
}
 