export const colors = {
  bg: {
    primary: '#0a0a0a',
    secondary: '#141414',
    tertiary: '#1a1a1a',
    input: '#1f1f1f',
  },
  text: {
    primary: '#e5e5e5',
    secondary: '#a3a3a3',
    tertiary: '#737373',
    inverse: '#0a0a0a',
  },
  accent: {
    red: '#dc2626',
    redMuted: '#991b1b',
    redLight: '#fca5a5',
  },
  semantic: {
    correct: '#22c55e',
    correctMuted: '#166534',
    incorrect: '#ef4444',
    incorrectMuted: '#991b1b',
    streak: '#f59e0b',
    streakMuted: '#92400e',
    xp: '#a855f7',
    info: '#3b82f6',
  },
  border: {
    subtle: '#262626',
    medium: '#404040',
    focus: '#dc2626',
  },
  overlay: {
    black50: 'rgba(0, 0, 0, 0.5)',
    black80: 'rgba(0, 0, 0, 0.8)',
  },
} as const;

export type Colors = typeof colors;
