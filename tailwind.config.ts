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
          text: '#2e2118',
          brown: '#8a4b25',
          gold: '#d4a05a',
          light: '#f6f4f2',
          cream: '#f5f0e8',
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
