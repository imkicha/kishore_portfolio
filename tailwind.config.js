/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0A0A0A',
          soft: '#0F0F12',
          card: '#121218'
        },
        primary: {
          DEFAULT: '#7C3AED',
          50: '#F5F0FF',
          100: '#EAE0FF',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9'
        },
        secondary: {
          DEFAULT: '#06B6D4',
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2'
        },
        accent: {
          DEFAULT: '#F59E0B',
          400: '#FBBF24',
          500: '#F59E0B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Geist"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        'grid-dark': "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
        'gradient-mesh': 'radial-gradient(at 20% 20%, rgba(124,58,237,0.25) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(6,182,212,0.2) 0px, transparent 50%), radial-gradient(at 0% 80%, rgba(245,158,11,0.12) 0px, transparent 50%)'
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(124,58,237,0.5)',
        'glow-cyan': '0 0 60px -10px rgba(6,182,212,0.5)',
        'inner-glow': 'inset 0 1px 0 0 rgba(255,255,255,0.05)'
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-slow': 'float 14s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'spin-slow': 'spin 30s linear infinite',
        'gradient': 'gradient 8s ease infinite',
        'blink': 'blink 1s step-start infinite'
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-20px) translateX(10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        gradient: {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        blink: {
          '0%, 50%': { opacity: 1 },
          '51%, 100%': { opacity: 0 }
        }
      }
    }
  },
  plugins: []
}
