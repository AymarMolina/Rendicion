/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        qw: {
          red:    '#C0392B',
          redark: '#922B21',
          amber:  '#E67E22',
          gold:   '#F0A500',
          cream:  '#FDF6EC',
          dark:   '#1A1A2E',
          slate:  '#2C3E50',
          muted:  '#7F8C8D',
        }
      },
      boxShadow: {
        'card': '0 8px 40px rgba(0,0,0,0.12)',
        'glow': '0 0 30px rgba(192,57,43,0.25)',
      }
    }
  },
  plugins: []
}
