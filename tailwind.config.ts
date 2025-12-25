import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // SpecCraft Design System Colors
      colors: {
        // Sidebar
        sidebar: {
          DEFAULT: '#000000',
          hover: '#1F1F1F',
        },
        // Primary Accent (Teal)
        accent: {
          DEFAULT: '#14B8A6', // teal-500
          hover: '#2DD4BF',   // teal-400
          active: '#0D9488',  // teal-600
        },
        // Semantic Colors
        panelist: '#3B82F6',      // blue
        stakeholder: '#8B5CF6',   // purple
        warning: '#F97316',       // orange
        error: '#EF4444',         // red
        success: '#22C55E',       // green
      },
      // SpecCraft Typography
      fontSize: {
        'xxs': ['9px', { lineHeight: '1.4' }],
        'xs-tight': ['10px', { lineHeight: '1.4' }],
        'xs-body': ['11px', { lineHeight: '1.5' }],
      },
      letterSpacing: {
        'widest': '0.1em',
        'wider-custom': '0.05em',
      },
      // SpecCraft Transitions
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
      // Sharp corners by default (no border-radius)
      borderRadius: {
        'none': '0',
        'sharp': '0',
      },
      // Sidebar width
      width: {
        'sidebar': '16rem',      // w-64
        'sidebar-collapsed': '3rem', // w-12
      },
    },
  },
  plugins: [],
}

export default config
