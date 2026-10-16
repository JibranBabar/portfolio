// eslint-disable-next-line no-undef
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  // darkMode: 'media', // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        display: ['var(--font-syne)', 'var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
      },
      colors: {
        yellow: '#efc603',
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(251, 146, 60, 0.35)',
        card: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
      },
      keyframes: {
        'fade-up': {
          from: {
            opacity: '0',
            transform: 'translateY(14px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'bounce-soft': {
          '0%, 100%': {transform: 'translateY(0)'},
          '50%': {transform: 'translateY(6px)'},
        },
        typing: {
          '0%, 100%': {width: '0%'},
          '30%, 70%': {width: '100%'},
        },
        blink: {
          '0%': {
            opacity: 0,
          },
        },
        'rotate-loader': {
          '0%': {
            transform: 'rotate(0deg)',
            strokeDashoffset: '360%',
          },
          '100%': {
            transform: 'rotate(360deg)',
            strokeDashoffset: '-360%',
          },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.65s ease-out both',
        'bounce-soft': 'bounce-soft 1.8s ease-in-out infinite',
      },
      screens: {
        touch: {raw: 'only screen and (pointer: coarse)'},
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
