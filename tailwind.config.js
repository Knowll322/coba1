/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#F2C238",
          light: "#F7D56B",
          dark: "#C99A1A",
        },
        orangeRed: {
          DEFAULT: "#E54B2A",
          light: "#EE7053",
          dark: "#B83416",
        },
        deepTeal: {
          DEFAULT: "#1F7275",
          light: "#2C9C9F",
          dark: "#144D4F",
        },
        charcoal: {
          DEFAULT: "#1A1A1A",
          light: "#262626",
          dark: "#0F0F0F",
        },
        magenta: {
          DEFAULT: "#E63988",
          light: "#F06EA8",
          dark: "#B81E65",
        },
        cream: {
          DEFAULT: "#FAF6EE",
          dark: "#ECE5D5",
        }
      },
      fontFamily: {
        bungee: ['"Bungee Shade"', 'cursive', 'sans-serif'],
        syne: ['"Syne"', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
        editorial: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 40s linear infinite',
        'spin-reverse-slow': 'spin-reverse 45s linear infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: 0.7, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.04)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
