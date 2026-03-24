/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'resume-bg': '#0f172a',
      },
      boxShadow: {
        'soft-glass':
          '0 18px 45px rgba(15,23,42,0.65), 0 0 0 1px rgba(148,163,184,0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
      },
      backdropBlur: {
        18: '18px',
      },
    },
  },
  plugins: [],
};

