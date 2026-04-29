/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#dce6ff',
          200: '#b8ccff',
          300: '#85a8ff',
          400: '#527cff',
          500: '#2952f5',
          600: '#1a3eeb',
          700: '#1530c8',
          800: '#1228a0',
          900: '#0e1f78',
        },
        sage: {
          50:  '#f2f8f4',
          100: '#dff0e5',
          200: '#b8ddc6',
          300: '#82c29e',
          400: '#4da277',
          500: '#2d8559',
          600: '#1e6b46',
          700: '#185538',
          800: '#14432d',
          900: '#103726',
        }
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}
