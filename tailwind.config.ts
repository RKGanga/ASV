import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A2E5C',
        slate: '#2B2F33',
        steel: '#F2F4F7',
        mist: '#2B2F33',
        accent: '#1E7F8C',
        ember: '#0A2E5C',
        paper: '#FFFFFF',
        line: '#C7CCD1',
      },
      fontFamily: {
        sans: ['"Satoshi"', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', '"Satoshi"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at 15% 15%, rgba(30, 127, 140, 0.2), transparent 45%)',
        'panel-glow': 'radial-gradient(circle at 80% 10%, rgba(10, 46, 92, 0.12), transparent 55%)',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
