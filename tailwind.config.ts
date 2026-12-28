import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#0A0A0A',
        slateMuted: '#52525B',
        hairline: '#E4E4E7',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(10, 10, 10, 0.06)',
        lift: '0 20px 60px rgba(10, 10, 10, 0.10)',
      },
    },
  },
  plugins: [],
};

export default config;
