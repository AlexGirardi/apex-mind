export const springConfig = {
  default: { damping: 15, stiffness: 150, mass: 1 },
  bouncy: { damping: 10, stiffness: 200, mass: 0.8 },
  gentle: { damping: 20, stiffness: 100, mass: 1.2 },
} as const;

export const timingConfig = {
  fast: { duration: 150 },
  normal: { duration: 300 },
  slow: { duration: 500 },
} as const;
