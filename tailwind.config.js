/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'soc-dark': {
          900: '#0a0e1a',
          800: '#0f1525',
          700: '#161b2d',
          600: '#1a2338',
        },
        'soc-blue': {
          500: '#00b4ff',
          400: '#33c4ff',
          300: '#66d4ff',
          glow: 'rgba(0, 180, 255, 0.6)',
        },
        'soc-cyan': {
          500: '#00f5ff',
          glow: 'rgba(0, 245, 255, 0.5)',
        },
        'soc-red': {
          500: '#ff4d4d',
          glow: 'rgba(255, 77, 77, 0.5)',
        },
        'soc-green': {
          500: '#00ff88',
          glow: 'rgba(0, 255, 136, 0.5)',
        },
        'soc-yellow': {
          500: '#ffcc00',
          glow: 'rgba(255, 204, 0, 0.5)',
        },
      },
      boxShadow: {
        'neon-blue': '0 0 10px rgba(0, 180, 255, 0.5), 0 0 20px rgba(0, 180, 255, 0.3)',
        'neon-cyan': '0 0 10px rgba(0, 245, 255, 0.5), 0 0 20px rgba(0, 245, 255, 0.3)',
        'neon-red': '0 0 10px rgba(255, 77, 77, 0.5), 0 0 20px rgba(255, 77, 77, 0.3)',
        'neon-green': '0 0 10px rgba(0, 255, 136, 0.5), 0 0 20px rgba(0, 255, 136, 0.3)',
        'card': '0 4px 20px rgba(0, 180, 255, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 180, 255, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 180, 255, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}