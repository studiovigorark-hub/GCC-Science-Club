import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        surface: 'hsl(var(--surface))',
        'surface-raised': 'hsl(var(--surface-raised))',
        border: 'hsl(var(--border))',
        muted: 'hsl(var(--muted))',
        accent: 'hsl(var(--accent))',
        violet: 'hsl(var(--violet))',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px hsl(var(--accent) / 0.15)',
        'glow-strong': '0 0 70px hsl(var(--accent) / 0.24)',
      },
      backgroundImage: {
        'aurora-cyan': 'radial-gradient(circle, hsl(var(--accent) / 0.24), transparent 65%)',
        'aurora-violet': 'radial-gradient(circle, hsl(var(--violet) / 0.2), transparent 65%)',
      },
    },
  },
  plugins: [],
} satisfies Config
