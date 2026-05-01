import {
  defineConfig,
  presetUno,
  presetAttributify,
  presetIcons,
} from 'unocss';

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
      warn: true,
    }),
  ],
  theme: {
    colors: {
      vault: {
        bg: '#0f172a',
        surface: '#1e293b',
        card: '#1e293b',
        border: '#334155',
        accent: '#6366f1',
        accentLight: '#818cf8',
        gold: '#f59e0b',
        green: '#10b981',
        text: '#f1f5f9',
        muted: '#94a3b8',
        danger: '#ef4444',
      },
    },
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
    },
  },
  shortcuts: {
    'glass-card':
      'bg-vault-surface border border-vault-border rounded-2xl shadow-xl backdrop-blur-sm',
    'btn-primary':
      'bg-vault-accent text-white px-4 py-2 rounded-lg font-semibold hover:bg-vault-accentLight transition-colors',
    'text-gradient':
      'bg-gradient-to-r from-vault-accent to-vault-gold bg-clip-text text-transparent',
  },
  safelist: [
    'animate-pulse',
    'animate-spin',
    'ring-2',
    'ring-vault-green',
    'ring-vault-danger',
    'text-vault-green',
    'text-vault-danger',
  ],
});
