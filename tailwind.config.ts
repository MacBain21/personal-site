import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base colors
        canvas: '#FAFAF9',
        'canvas-dark': '#F5F5F4',
        charcoal: '#1C1C1E',
        'charcoal-light': '#2C2C2E',
        slate: '#64748B',
        'slate-light': '#94A3B8',

        // Accent (Deep Blue)
        accent: {
          50: '#F0F7FF',
          100: '#E0EFFF',
          200: '#B9DCFF',
          300: '#7CC0FF',
          400: '#3DA3FF',
          500: '#0D7FDC',
          600: '#0A62B0',
          700: '#074A87',
          800: '#05335E',
          900: '#021D36',
        },

        // Surfaces
        surface: '#FFFFFF',
        'surface-elevated': '#FFFFFF',
        border: '#E5E7EB',
        'border-subtle': '#F3F4F6',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.625rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.875rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.625rem' }],
        '5xl': ['3rem', { lineHeight: '3.375rem' }],
        '6xl': ['3.75rem', { lineHeight: '4.125rem' }],
        '7xl': ['4.5rem', { lineHeight: '4.875rem' }],
        '8xl': ['6rem', { lineHeight: '6.375rem' }],
      },
      spacing: {
        'section-sm': '4rem',
        'section-md': '6rem',
        'section-lg': '8rem',
        'section-xl': '10rem',
        'gutter': '1.5rem',
        'gutter-lg': '2rem',
      },
    },
  },
  plugins: [],
};

export default config;
