/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        warm: {
          DEFAULT: 'var(--warm)',
          foreground: 'var(--warm-foreground)',
        },
        success: 'var(--success)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        '2xl': '1.5rem',
        '3xl': '2rem',
        '4xl': '3rem',
      },
      fontFamily: {
        sans: ['var(--font-plus-jakarta-sans)', 'sans-serif'],
      },
      boxShadow: {
        'warm': '0 4px 24px rgba(246, 173, 85, 0.2)',
        'blue': '0 4px 24px rgba(43, 108, 176, 0.2)',
        'teal': '0 4px 24px rgba(56, 178, 172, 0.2)',
        'card': '0 2px 16px rgba(26, 32, 44, 0.08)',
        'card-hover': '0 12px 40px rgba(43, 108, 176, 0.18)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};