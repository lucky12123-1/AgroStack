import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        page: '#FAF9F4',
        alt: '#EEF3EA',
        card: '#FFFFFF',
        'card-border': '#DCE5D8',
        ink: '#1F3A2D',
        body: '#52665A',
        eyebrow: '#357048',
        primary: '#2F5240',
        leaf: '#5A9363',
        highlight: '#4C8A5C',
        'status-good': '#2F7A47',
        'status-low': '#E8A33D',
        'status-low-text': '#8F5600',
        'status-dry': '#E05A4D',
        'status-dry-text': '#B3382C',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
};

export default config;
