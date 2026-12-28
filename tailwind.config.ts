import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        kursto: {
          text: '#1e293b',
          bg: '#f8fafc',
          'bg-secondary': '#ffffff',
          'bg-tertiary': '#e2e8f0',
          primary: '#92400e',
          'primary-dark': '#6b2d0c',
          accent: '#b45309',
          gold: '#d97706',
        },
        profit: '#10b981',
        loss: '#ef4444',
      },
      fontFamily: {
        questrial: ['Questrial', 'sans-serif'],
        racing: ['Racing Sans One', 'cursive'],
      },
    },
  },
  plugins: [],
}
export default config
