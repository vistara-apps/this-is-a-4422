/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(221, 83%, 53%)",
        primaryHover: "hsl(221, 83%, 45%)",
        secondary: "hsl(271, 91%, 65%)",
        accent: "hsl(142, 76%, 36%)",
        accentSoft: "hsl(142, 76%, 96%)",
        bg: "hsl(0, 0%, 100%)",
        bgDark: "hsl(222, 47%, 11%)",
        surface: "hsl(210, 40%, 98%)",
        surfaceDark: "hsl(222, 47%, 15%)",
        border: "hsl(214, 32%, 91%)",
        text: "hsl(222, 47%, 11%)",
        textMuted: "hsl(215, 16%, 47%)",
        success: "hsl(142, 76%, 36%)",
        warning: "hsl(38, 92%, 50%)",
        error: "hsl(0, 84%, 60%)"
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'full': '9999px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px'
      },
      boxShadow: {
        'card': '0 4px 16px hsla(222, 47%, 11%, 0.08)',
        'cardHover': '0 8px 24px hsla(222, 47%, 11%, 0.12)',
        'drawer': '0 -4px 24px hsla(222, 47%, 11%, 0.15)'
      },
      animation: {
        'pulse-slow': 'pulse 2s infinite',
        'fadeIn': 'fadeIn 0.25s ease-out',
        'slideUp': 'slideUp 0.25s ease-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}