import type { MathTierConfig, TierConfig } from '@/types';

export const FREE_TIER_DAILY_SESSIONS = 3;

export const SESSION_PROBLEM_COUNTS = {
  quick: 10,
  standard: 20,
  marathon: 50,
} as const;

export const ELO_INITIAL = 1200;
export const ELO_K_FACTOR_NEW = 40;
export const ELO_K_FACTOR_ESTABLISHED = 20;
export const ELO_GAMES_THRESHOLD = 30;

export const STREAK_GRACE_HOURS = 36;

export const NBACK_TRIALS_PER_SESSION = 20;
export const NBACK_TRIAL_DURATION_MS = 3000;
export const NBACK_INTER_TRIAL_MS = 500;
export const NBACK_LEVEL_UP_THRESHOLD = 0.8;
export const NBACK_LEVEL_DOWN_THRESHOLD = 0.5;

export const MATH_TIERS: MathTierConfig[] = [
  {
    id: 'tier1',
    name: 'Tier 1',
    description: '2-digit + 1-digit',
    unlockedByDefault: true,
    operandRange: [10, 99],
    timePerProblem: 10,
    problemsPerSession: 20,
  },
  {
    id: 'tier2',
    name: 'Tier 2',
    description: '2-digit × 2-digit',
    unlockedByDefault: true,
    operandRange: [10, 99],
    timePerProblem: 15,
    problemsPerSession: 20,
  },
  {
    id: 'tier3',
    name: 'Tier 3',
    description: '3-digit × 2-digit',
    unlockedByDefault: false,
    operandRange: [100, 999],
    timePerProblem: 20,
    problemsPerSession: 15,
  },
  {
    id: 'tier4',
    name: 'Tier 4',
    description: 'Percentages & fractions',
    unlockedByDefault: false,
    operandRange: [10, 9999],
    timePerProblem: 15,
    problemsPerSession: 15,
  },
  {
    id: 'tier5',
    name: 'Tier 5',
    description: 'Mixed operations under pressure',
    unlockedByDefault: false,
    operandRange: [10, 999],
    timePerProblem: 10,
    problemsPerSession: 20,
  },
];

export const SUBSCRIPTION_TIERS: TierConfig[] = [
  {
    id: 'free',
    name: 'Free',
    dailySessionLimit: 3,
    features: ['3 daily puzzles', 'Basic mental math (Tier 1-2)', '5 N-Back sessions/week'],
    monthlyPrice: null,
    yearlyPrice: null,
  },
  {
    id: 'pro',
    name: 'Pro',
    dailySessionLimit: null,
    features: [
      'Unlimited puzzles',
      'All training modes',
      'AI adaptive difficulty',
      'Detailed analytics',
      'No ads',
    ],
    monthlyPrice: 9.99,
    yearlyPrice: 79.99,
  },
  {
    id: 'elite',
    name: 'Elite',
    dailySessionLimit: null,
    features: [
      'Everything in Pro',
      'AI coaching chatbot',
      'Mock trading simulations',
      'Live challenge matches',
      'Exclusive community',
    ],
    monthlyPrice: 29.99,
    yearlyPrice: 199.99,
  },
];

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api';

export const LEVEL_TITLES = [
  { min: 1, max: 5, title: 'Novice' },
  { min: 6, max: 10, title: 'Apprentice' },
  { min: 11, max: 20, title: 'Analyst' },
  { min: 21, max: 35, title: 'Strategist' },
  { min: 36, max: 50, title: 'Quant' },
  { min: 51, max: 70, title: 'Market Maker' },
  { min: 71, max: 100, title: 'Apex Mind' },
] as const;
