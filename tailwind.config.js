/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ide: {
          bg: '#0d1117',
          panel: '#161b22',
          border: '#30363d',
          keyword: '#569cd6',
          string: '#ce9178',
          comment: '#6a9955',
          error: '#f14c4c',
          yellow: '#dcdcaa',
          text: '#c9d1d9',
          caret: '#58a6ff'
        }
      },
      fontFamily: {
        mono: ['"Fira Code"', '"JetBrains Mono"', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', '"Space Grotesk"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
