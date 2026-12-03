/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'sage-green': '#648B68',
        'deep-emerald': '#14513D',
        'secondary-green': '#8EAE91',
        'soft-green': '#EFF5EF',
        'warm-ivory': '#FAFAF6',
        'white-surface': '#FFFFFF',
        'antique-gold': '#C6A568',
        'antique-gold-soft': '#FFEFD7',
        'primary-text': '#26352D',
        'secondary-text': '#526259',
        'muted-text': '#78847C',
        'sage-text': '#416747',
        'border-subtle': '#E5EBE5',
        'error-red': '#BA1A1A',
      },
      fontFamily: {
        sans: ['"Manrope"', '"Inter"', '"Noto Sans Devanagari"', 'sans-serif'],
        arabic: ['"Amiri"', '"Noto Naskh Arabic"', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', 'serif'],
        'urdu-heading': ['"Bombay Black"', '"Amiri"', '"Noto Nastaliq Urdu"', 'serif'],
        hindi: ['"Noto Sans Devanagari"', '"Manrope"', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        banner: '18px',
        control: '12px',
      },
      boxShadow: {
        card: '0 2px 10px rgba(20, 81, 61, 0.04)',
        featured: '0 6px 20px rgba(20, 81, 61, 0.12)',
        paper: '0 4px 18px rgba(198, 165, 104, 0.08)',
      },
    },
  },
  plugins: [],
};
