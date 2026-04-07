/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0F172A',
        violet: '#8B5CF6',
        cyan: '#22D3EE',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34, 211, 238, 0.4), 0 0 30px rgba(34, 211, 238, 0.18)',
        panel: '0 30px 80px rgba(15, 23, 42, 0.45)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
      },
      animation: {
        pulseBorder: 'pulseBorder 2.8s ease-in-out infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
      },
      keyframes: {
        pulseBorder: {
          '0%, 100%': {
            boxShadow: '0 0 0 0 rgba(34, 211, 238, 0.2), 0 0 20px rgba(34, 211, 238, 0.18)',
          },
          '50%': {
            boxShadow: '0 0 0 6px rgba(34, 211, 238, 0), 0 0 34px rgba(34, 211, 238, 0.4)',
          },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -10px, 0)' },
        },
      },
    },
  },
  plugins: [],
}
