/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(0, 0%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(42, 100%, 62%)',
        border: 'hsl(240, 4%, 16%)',
        crypto: 'hsl(280, 100%, 70%)',
        primary: 'hsl(262, 83%, 58%)',
        success: 'hsl(142, 76%, 36%)',
        surface: 'hsl(240, 6%, 10%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(240, 5%, 64%)',
        surfaceHover: 'hsl(240, 6%, 14%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '6px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(240, 10%, 0%, 0.3)',
        'glow': '0 0 24px hsla(262, 83%, 58%, 0.3)',
        'elevated': '0 8px 32px hsla(240, 10%, 0%, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}