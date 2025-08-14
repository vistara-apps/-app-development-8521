/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(200, 80%, 50%)',
        accent: 'hsl(45, 90%, 55%)',
        bg: 'hsl(210, 30%, 15%)',
        surface: 'hsl(210, 30%, 20%)',
        text: 'hsl(0, 0%, 95%)',
        'text-muted': 'hsl(0, 0%, 75%)',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.15)',
        focus: '0 0 0 3px hsl(45, 90%, 55%)',
      },
      animation: {
        'tile-fall': 'tilefall 2s linear forwards',
        'score-pop': 'scorepop 0.3s ease-out',
        'pulse-glow': 'pulseglow 1s ease-in-out infinite',
      },
      keyframes: {
        tilefall: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '10%': { opacity: '1' },
          '100%': { transform: 'translateY(calc(100vh + 100px))' },
        },
        scorepop: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.3)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        pulseglow: {
          '0%, 100%': { boxShadow: '0 0 20px hsl(45, 90%, 55%, 0.5)' },
          '50%': { boxShadow: '0 0 40px hsl(45, 90%, 55%, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}