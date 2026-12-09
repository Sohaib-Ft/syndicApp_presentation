/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#0B1B33',
          900: '#102444',
          800: '#1E3A6E',
          700: '#2B4F86',
          muted: '#7FA3D1',
          soft: '#A5C4EB',
        },
        amberBrand: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#F97316',
        },
        surface: {
          light: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
        },
      },
      maxWidth: {
        content: '1200px',
      },
      borderRadius: {
        logo: '24%',
      },
      boxShadow: {
        'navy-btn':
          '0 10px 25px -5px rgba(30, 58, 110, 0.35), 0 4px 10px -2px rgba(11, 27, 51, 0.25)',
        'amber-glow': '0 14px 34px -6px rgba(249, 115, 22, 0.35)',
        'light-card':
          '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.06)',
        'light-card-hover':
          '0 4px 12px rgba(15, 23, 42, 0.06), 0 20px 40px -12px rgba(30, 58, 110, 0.14)',
        'glass-card':
          '0 16px 40px -12px rgba(5, 12, 26, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
      },
      backgroundImage: {
        'navy-hero':
          'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(43, 79, 134, 0.28) 0%, transparent 65%), linear-gradient(155deg, #1E3A6E 0%, #11264B 48%, #0B1B33 100%)',
        'amber-gradient': 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)',
        'navy-btn-gradient': 'linear-gradient(135deg, #1E3A6E 0%, #2B4F86 100%)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
