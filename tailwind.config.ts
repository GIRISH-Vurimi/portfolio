import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0EA5A4',
        accent: '#7C3AED',
        background: '#0F172A',
        surface: '#071032',
        muted: '#94A3B8',
        success: '#10B981',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-fira)', 'Fira Code', 'monospace'],
      },
      borderRadius: { sm: '6px', md: '12px', lg: '20px' },
      animation: {
        'fade-up': 'fadeUp 0.42s cubic-bezier(0.22,1,0.36,1) both',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(14,165,164,0.25)',
        'glow-accent': '0 0 40px rgba(124,58,237,0.25)',
        card: '0 4px 32px rgba(0,0,0,0.45)',
        'card-hover': '0 8px 48px rgba(14,165,164,0.15), 0 4px 24px rgba(0,0,0,0.5)',
      },
    },
  },
  plugins: [],
};
export default config;
