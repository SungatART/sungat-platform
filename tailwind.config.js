/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'void': '#020202',
        'cinema': '#0A0A0B',
        'off-stage': '#111113',
        'spotlight': '#FFFFFF',
        'script': '#94A3B8',
        'tv-green': '#22C55E',
        'electric-blue': '#3B82F6',
        'talent-purple': '#8B5CF6',
        'record-red': '#EF4444',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.5)',
        'glow-purple': '0 0 20px rgba(139, 92, 246, 0.5)',
        'glow-white': '0 0 20px rgba(255, 255, 255, 0.3)',
        'glow-tv-green': '0 0 20px rgba(34, 197, 94, 0.5)',
        'glass-rim': 'inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 15s ease infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
  safelist: [
    {
      pattern: /(bg|text|border)-(void|cinema|electric-blue|talent-purple|record-red)/,
    },
  ],
};
