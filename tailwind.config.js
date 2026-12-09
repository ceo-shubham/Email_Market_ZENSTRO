/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zyanix: {
          dark: '#F8FAFC',    // main page background (slate-50)
          card: '#FFFFFF',    // card/panel background (pure white)
          border: '#E2E8F0',  // border color (slate-200)
          muted: '#F1F5F9',   // table header / subtle surface (slate-100)
          hover: '#E2E8F0',   // hover surface
          blue: '#2563EB',    // action blue (blue-600)
          sky: '#0284C7',     // sky-600
          emerald: '#059669', // emerald-600
          amber: '#D97706',   // amber-600
          rose: '#DC2626',    // red-600
          text: '#0F172A',    // primary text (slate-900)
          dim: '#64748B',     // secondary text (slate-500)
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'default': '6px',
        'md': '6px',
        'lg': '8px',
        'xl': '10px',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
      }
    },
  },
  plugins: [],
}
