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
          primary: '#2563eb',
          'primary-dark': '#1e40af',
          accent: '#0891b2',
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
