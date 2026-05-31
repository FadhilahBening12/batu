/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#14532D',
          medium: '#166534',
          light: '#22C55E',
        },
        accent: '#F97316',
        neutral: {
          white: '#FFFFFF',
          gray: '#F5F5F5',
          border: '#D1D5DB',
          text: '#1E293B',
        }
      },
      fontFamily: {
        poppins: ['var(--font-poppins)'],
        inter: ['var(--font-inter)'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        '3xl': '24px',
      },
    },
  },
  plugins: [],
}