import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0C1F3F',
        gold: '#C9A84C'
      }
    }
  },
  plugins: []
} satisfies Config;
