/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0807',
          900: '#11100e',
          800: '#1a1614',
          700: '#241e1a',
          600: '#322a25',
        },
        gold: {
          50: '#fbf3df',
          100: '#f3e3b8',
          200: '#e8d08c',
          300: '#dcbb63',
          400: '#cfa647',
          500: '#c9a961',
          600: '#a8843a',
          700: '#7a5e28',
        },
        ember: {
          400: '#d97e57',
          500: '#b4654a',
          600: '#8a4a36',
        },
        cream: {
          50: '#fbf6ec',
          100: '#f5e9d4',
          200: '#ebe5d6',
          300: '#d8cfb8',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        accent: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(201, 169, 97, 0.35)',
        glass: '0 10px 40px -12px rgba(0, 0, 0, 0.55)',
        soft: '0 30px 60px -30px rgba(0, 0, 0, 0.7)',
      },
      backgroundImage: {
        'radial-gold':
          'radial-gradient(circle at 30% 20%, rgba(201,169,97,0.18), transparent 55%)',
        'radial-ember':
          'radial-gradient(circle at 80% 80%, rgba(180,101,74,0.18), transparent 60%)',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.95 0 0 0 0 0.85 0 0 0 0 0.6 0 0 0 0.06 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.78' },
        },
      },
      animation: {
        shimmer: 'shimmer 4s linear infinite',
        float: 'float 5s ease-in-out infinite',
        flicker: 'flicker 3.5s ease-in-out infinite',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
