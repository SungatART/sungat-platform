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
        'brand-gold': '#D4AF37',
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(59, 130, 246, 0.5)',
        'glow-purple': '0 0 20px rgba(139, 92, 246, 0.5)',
        'glow-white': '0 0 20px rgba(255, 255, 255, 0.3)',
        'glow-tv-green': '0 0 20px rgba(34, 197, 94, 0.5)',
        'glass-rim': 'inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
        'premium': '0 20px 40px -15px rgba(0,0,0,0.4)',
        'gold-soft': '0 10px 30px -10px rgba(212, 175, 55, 0.2)',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'soft': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-up': 'slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-down': 'slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'float': 'float 6s ease-in-out infinite',
        'gradient-shift': 'gradientShift 15s ease infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scan-y': 'scanY 3s linear infinite',
        'progress-fast': 'progressFast 2s ease-out forwards',
        'glimmer': 'glimmer 3s ease-in-out infinite',
        'subtle-drift': 'subtleDrift 20s linear infinite',
        'orbit': 'orbit 60s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.98)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scanY: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
        progressFast: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        glimmer: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        subtleDrift: {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(-20px, -20px)' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    {
      pattern: /(bg|text|border)-(void|cinema|electric-blue|talent-purple|record-red|brand-gold)/,
    },
  ],
};
