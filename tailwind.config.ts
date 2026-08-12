import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF0F3',
          100: '#FFE1E7',
          200: '#FFC4CE',
          300: '#FF97A8',
          400: '#FF5C78',
          500: '#FF2D55', // Primary Pink
          600: '#E01742',
          700: '#B80D33',
          800: '#940E2D',
          900: '#7A112B',
        },
        orangeBrand: {
          50: '#FFF8F0',
          100: '#FFEECC',
          200: '#FFD999',
          300: '#FFBF66',
          400: '#FF9B33',
          500: '#FF6B00', // Vibrant Orange
          600: '#DB5500',
          700: '#B23F00',
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #FF2D55 0%, #FF6B00 100%)',
        'soft-gradient': 'linear-gradient(135deg, #FFF0F3 0%, #FFF8F0 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #FFF8F9 100%)',
      },
      boxShadow: {
        'pink-glow': '0 10px 25px -5px rgba(255, 45, 85, 0.25)',
        'orange-glow': '0 10px 25px -5px rgba(255, 107, 0, 0.25)',
        'card-hover': '0 14px 30px rgba(255, 45, 85, 0.12)',
      }
    },
  },
  plugins: [],
};

export default config;
