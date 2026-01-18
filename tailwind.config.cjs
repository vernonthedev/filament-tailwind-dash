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
          background: {
            DEFAULT: '#f9fafb',
            dark: '#020617',
          },
          surface: {
            DEFAULT: '#ffffff',
            dark: '#0b1120',
          },
          border: {
            DEFAULT: '#e5e7eb',
            dark: '#1e293b',
          },
          primary: {
            DEFAULT: '#2563eb',
            foreground: '#ffffff',
          },
          muted: {
            DEFAULT: '#6b7280',
            dark: '#9ca3af',
          },
        },
        boxShadow: {
          soft: '0 10px 15px -3px rgba(15, 23, 42, 0.08), 0 4px 6px -4px rgba(15, 23, 42, 0.06)',
        },
        borderRadius: {
          xl: '0.9rem',
        },
        fontFamily: {
          sans: ['system-ui', 'ui-sans-serif', 'Inter', 'sans-serif'],
        },
      },
    },
    plugins: [],
  };