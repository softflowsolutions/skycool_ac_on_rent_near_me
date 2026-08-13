import type { Config } from 'tailwindcss';

/**
 * GLOBAL THEME — change these 3 colors and the whole site updates.
 * - BRAND        primary brand color (buttons, links, focus rings)
 * - ACCENT       secondary action color (CTAs, badges, highlights)
 * - HIGHLIGHT    tertiary color (decorative, gradients, service tags)
 *
 * The hex codes below are sampled from the brand logo at
 * `public/images/logo/logo.png` (AC on Rent Near Me):
 *   BRAND     = logo "A" deep navy (#003080) — most dominant blue
 *   ACCENT    = logo mid-blue accent (#0070C0) — underline + mid tones
 *   HIGHLIGHT = logo sky/cyan blue (#0080D0) — gradient tail
 * Also exposed: `ink` (charcoal #303030) — taken from the logo wordmark "nearme" + tagline.
 *
 * Tints/shades are auto-derived via Tailwind's color opacity utilities.
 * Components consume them via `bg-brand`, `text-accent`, `border-highlight`.
 */
const BRAND = '#003080';      // logo "A" deep navy
const ACCENT = '#0070C0';     // logo mid-blue underline accent
const HIGHLIGHT = '#0080D0';  // logo sky-blue gradient tail
const INK = '#303030';        // logo charcoal wordmark

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: BRAND,
          dark: '#001E54',
          light: '#0080D0',
          50: '#E6F0FB',
          100: '#CCE0F7',
          500: BRAND,
          600: '#002560',
          700: '#001E54',
        },
        accent: {
          DEFAULT: ACCENT,
          dark: '#005A9C',
          50: '#E6F2FB',
          100: '#CCE4F7',
          600: '#005A9C',
        },
        highlight: {
          DEFAULT: HIGHLIGHT,
          dark: '#006AAC',
          50: '#E6F4FC',
          100: '#CCE9F9',
          500: HIGHLIGHT,
          600: '#006AAC',
        },
        // legacy aliases kept so existing component classes still resolve
        primary: { DEFAULT: BRAND, dark: '#001E54', light: '#0080D0', 50: '#E6F0FB', 100: '#CCE0F7', 500: BRAND, 600: '#002560', 700: '#001E54', 900: '#00143C' },
        // Charcoal from the logo wordmark.
        ink: {
          DEFAULT: INK,
          dark:   '#1A1A1A',
          light:  '#6B7280',
          50:     '#FAFAFA',
          100:    '#F3F4F6',
          500:    '#6B7280',
          700:    INK,
          900:    '#1A1A1A',
        },
        secondary: { DEFAULT: HIGHLIGHT, dark: '#006AAC' },
        sky: { 50: '#E6F4FC', 100: '#CCE9F9', 200: '#99D3F3', 300: '#66BDED', 400: '#33A7E7', 500: HIGHLIGHT, 600: '#006AAC', 700: '#00548A', 800: '#003E66', 900: '#002844' },
        cool: { 50: '#E6F4FC', 100: '#CCE9F9', 500: HIGHLIGHT, 600: '#006AAC', 700: '#00548A', 900: '#002844' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07)',
        lg: '0 10px 25px rgba(0,0,0,0.1)',
        xl: '0 20px 40px rgba(0,0,0,0.12)',
        brand: '0 8px 20px rgba(0,48,128,0.3)',
        accent: '0 8px 20px rgba(0,112,192,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        shimmer: 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideInLeft: { '0%': { opacity: '0', transform: 'translateX(-20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        pulseSoft: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      backgroundImage: {
        'gradient-brand': `linear-gradient(135deg, ${HIGHLIGHT} 0%, ${BRAND} 100%)`,
        'gradient-accent': `linear-gradient(135deg, ${ACCENT} 0%, ${BRAND} 100%)`,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
      },
    },
  },
  plugins: [],
};

export default config;