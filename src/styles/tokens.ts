export const tokens = {
  colors: {
    obsidian: '#080808',
    obsidianElevated: '#101010',
    graphite: '#222222',
    gold: '#C5A66A',
    goldLight: '#DFC793',
    goldDark: '#947842',
    ivory: '#F1EEE8',
    ivoryMuted: '#B8B3A8',
    ivorySubtle: '#8A857C',
    borderHairline: 'rgba(241, 238, 232, 0.1)',
    borderStrong: 'rgba(241, 238, 232, 0.2)',
    borderGold: 'rgba(197, 166, 106, 0.35)',
  },
  typography: {
    display: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif",
    sans: "var(--font-inter), 'Inter', system-ui, sans-serif",
    editorial: "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif",
    scale: {
      hero: 'clamp(2.5rem, 6vw, 5.25rem)',
      h1: 'clamp(2.25rem, 4.8vw, 4.25rem)',
      h2: 'clamp(1.75rem, 3.4vw, 3rem)',
      h3: 'clamp(1.25rem, 2vw, 1.75rem)',
      bodyLg: 'clamp(1.0625rem, 1.25vw, 1.25rem)',
      body: '1rem',
      label: '0.75rem',
    },
  },
  spacing: {
    sectionCompact: 'clamp(3.75rem, 6.5vw, 5.5rem)',
    sectionDefault: 'clamp(5rem, 9vw, 8rem)',
    sectionCinematic: 'clamp(6.5rem, 12vw, 10.5rem)',
    gutter: 'clamp(1.25rem, 3vw, 3rem)',
  },
  containers: {
    narrow: '768px',
    content: '1080px',
    default: '1280px',
    wide: '1440px',
  },
  radii: {
    none: '0px',
    sm: '0.25rem',
    md: '0.75rem',
    lg: '1rem',
    pill: '9999px',
  },
  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },
  animation: {
    durations: {
      instant: 0.15,
      fast: 0.28,
      base: 0.55,
      slow: 0.85,
      cinematic: 1.1,
    },
    easings: {
      luxury: [0.16, 1, 0.3, 1] as const,
      entrance: [0.22, 1, 0.36, 1] as const,
      exit: [0.4, 0, 1, 1] as const,
    },
  },
} as const;

export type DesignTokens = typeof tokens;
