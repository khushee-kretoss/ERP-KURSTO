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
          text: '#f1f5f9',
          bg: '#0f172a',
          'bg-secondary': '#1e293b',
          'bg-tertiary': '#334155',
          primary: '#3b82f6',
          'primary-dark': '#1e40af',
          accent: '#06b6d4',
          gold: '#f59e0b',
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
