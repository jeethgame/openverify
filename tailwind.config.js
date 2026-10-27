/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aicte: {
          green: '#1F8268',
          greenHover: '#176b55',
          greenLight: '#EAF8F4',
          greenMint: '#7DEDAA',
          purple: '#8800FF',
          purpleDark: '#1300FF',
          purpleLight: '#F6F4FF',
          purpleMuted: '#B09EFF',
          navy: '#19154E',
          navyDark: '#110D3B',
          textDark: '#19154E',
          textMuted: '#5B5E76',
          bg: '#F8F9FD',
          card: '#FFFFFF',
          border: 'rgba(25, 21, 78, 0.08)',
          borderSubtle: 'rgba(25, 21, 78, 0.04)',
          blue: '#3DA1FF',
          blueLight: '#EBF5FF',
          teal: '#4ECCCF',
          tealLight: '#E6F9FA',
          red: '#F56687',
          redLight: '#FEECF0',
          yellow: '#FDD963',
          yellowLight: '#FFFAEB',
          sidebar: '#19154E',
          sidebarHover: '#231F60',
          sidebarActive: '#2D2875',
          sidebarText: '#A8ABBE'
        }
      },
      fontFamily: {
        heading: ['"Manrope"', 'sans-serif'],
        sans: ['"Inter"', '"Manrope"', 'system-ui', 'sans-serif'],
        serif: ['"Libre Baskerville"', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'elevation-1': '0 10px 20px -20px rgba(0, 0, 0, 0.25)',
        'elevation-2': '0 10px 30px -20px rgba(0, 0, 0, 0.25)',
        'elevation-3': '0 30px 30px -20px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
