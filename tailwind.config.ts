import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // 深色背景色 (dashboard)
        background: {
          900: '#0a0e1a',
          800: '#111827',
          700: '#1f2937',
          600: '#374151',
        },
        // 蓝色荧光色系 (dashboard)
        neon: {
          blue: '#00d4ff',
          blueDark: '#0080ff',
          blueLight: '#40e0ff',
          purple: '#9d4edd',
          purpleDark: '#7b2cbf',
          cyan: '#00fff5',
        },
        // 功能色 (dashboard)
        status: {
          success: '#00ff9d',
          warning: '#ffb800',
          error: '#ff4757',
          info: '#00d4ff',
        },
        // SOC 深色背景 (agents)
        'soc-dark': {
          900: '#0a0e1a',
          800: '#0f1525',
          700: '#161b2d',
          600: '#1a2338',
        },
        // SOC 蓝色 (agents)
        'soc-blue': {
          500: '#00b4ff',
          400: '#33c4ff',
          300: '#66d4ff',
          glow: 'rgba(0, 180, 255, 0.6)',
        },
        // SOC 青色 (agents)
        'soc-cyan': {
          500: '#00f5ff',
          glow: 'rgba(0, 245, 255, 0.5)',
        },
        // SOC 红色 (agents)
        'soc-red': {
          500: '#ff4d4d',
          glow: 'rgba(255, 77, 77, 0.5)',
        },
        // SOC 绿色 (agents)
        'soc-green': {
          500: '#00ff88',
          glow: 'rgba(0, 255, 136, 0.5)',
        },
        // SOC 黄色 (agents)
        'soc-yellow': {
          500: '#ffcc00',
          glow: 'rgba(255, 204, 0, 0.5)',
        },
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0, 212, 255, 0.3), 0 0 40px rgba(0, 212, 255, 0.1)',
        'neon-purple': '0 0 20px rgba(157, 78, 221, 0.3), 0 0 40px rgba(157, 78, 221, 0.1)',
        'neon-cyan': '0 0 10px rgba(0, 245, 255, 0.5), 0 0 20px rgba(0, 245, 255, 0.3)',
        'neon-red': '0 0 10px rgba(255, 77, 77, 0.5), 0 0 20px rgba(255, 77, 77, 0.3)',
        'neon-green': '0 0 10px rgba(0, 255, 136, 0.5), 0 0 20px rgba(0, 255, 136, 0.3)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.2)' },
        },
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
export default config
