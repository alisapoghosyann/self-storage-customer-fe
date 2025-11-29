import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gray: {
          950: '#191919',
          900: '#0F172A',
          850: '#111827',
          800: '#323232',
          700: '#475569',
          600: '#64748B',
          550: '#606060',
          525: '#7A7A7A',
          500: '#8C8C8C',
          475: '#939393',
          450: '#828282',
          425: '#404040',
          400: '#6A6A6A',
          375: '#34D399',
          350: '#7B7B7B',
          325: '#94A3B8',
          300: '#CBD5E1',
          275: '#E5E7EB',
          250: '#E0E0E0',
          225: '#ADADAD',
          200: '#FAFAFA',
          175: '#F5F5F5',
          150: '#E2E8F0',
          125: '#EAEAEA',
          100: '#F8FAFC',
        },
        primary: {
          500: '#00539B',
          400: '#1F87C3',
          300: '#136DA2',
          200: '#E1EFF8',
          100: '#DFF0FF',
        },
        red: {
          400: '#ED4F9D',
        },
      },
    },
    screens: {
      xxs: '360px',
      xs: '500px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
      '3xl': '1920px',
    },
    boxShadow: {
      custom: '0px 4px 8px rgba(0, 0, 0, 0.17)',
    },
  },
  plugins: [],
} satisfies Config;
