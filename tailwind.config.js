/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      colors: {
        cream: {
          50:  '#faf9f6',
          100: '#f4f1eb',
          200: '#e8e1d4',
        },
        ink: {
          DEFAULT: '#1a1612',
          light: '#3d3630',
          muted: '#7a6f65',
          faint: '#b5ada4',
        },
        terra: {
          DEFAULT: '#c4622d',
          light: '#d4784a',
          dark:  '#a34e21',
        },
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-out',
        'slide-in-r': 'slideInRight 0.35s ease-out',
        'slide-up':   'slideUp 0.35s ease-out',
        'scale-in':   'scaleIn 0.25s ease-out',
      },
      keyframes: {
        fadeIn:       { from: { opacity: 0 },                         to: { opacity: 1 } },
        slideInRight: { from: { transform: 'translateX(100%)' },      to: { transform: 'translateX(0)' } },
        slideUp:      { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        scaleIn:      { from: { opacity: 0, transform: 'scale(0.97)' }, to: { opacity: 1, transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}
