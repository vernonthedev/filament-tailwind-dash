/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Based on Filament's default palette (approximate)
        background: {
          DEFAULT: '#f3f4f6', // slate-100-ish
          dark: '#020617',    // slate-950
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#020617',    // panels are almost same as background but bordered
        },
        border: {
          DEFAULT: '#e5e7eb', // neutral border
          dark: '#1f2933',    // subtle border in dark
        },
        primary: {
          DEFAULT: '#4f46e5',       // indigo-600-ish
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#6b7280',       // text-slate-500/600-ish
          dark: '#9ca3af',
        },
      },
      boxShadow: {
        // Filament uses a very subtle shadow on cards
        soft: '0 2px 4px rgba(15, 23, 42, 0.04)',
      },
      borderRadius: {
        // Filament cards are slightly rounded, not pill-like
        lg: '0.75rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'ui-sans-serif', 'sans-serif'],
      },
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1.15rem' }],
        sm: ['0.8125rem', { lineHeight: '1.25rem' }], // 13px
        base: ['0.875rem', { lineHeight: '1.4rem' }], // 14px
        lg: ['1rem', { lineHeight: '1.5rem' }],
      },
    },
  },
  plugins: [],
};