export type ModuleType = 'quant-arena' | 'mental-math' | 'dual-n-back';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type ProblemCategory =
  | 'expected_value'
  | 'conditional_probability'
  | 'combinatorics'
  | 'game_theory'
  | 'markov_chains'
  | 'optimal_stopping'
  | 'arithmetic'
  | 'algebra'
  | 'geometry'
  | 'logic';

export interface Problem {
  id: string;
  moduleType: ModuleType;
  category: ProblemCategory;
  difficulty: Difficulty;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  eloRating: number;
  timeLimit: number;
  tags: string[];
}

export type MathTier = 'tier1' | 'tier2' | 'tier3' | 'tier4' | 'tier5';

export interface MathTierConfig {
  id: MathTier;
  name: string;
  description: string;
  unlockedByDefault: boolean;
  operandRange: [number, number];
  timePerProblem: number;
  problemsPerSession: number;
}

export type MathOperation = 'addition' | 'subtraction' | 'multiplication' | 'division' | 'percentage' | 'mixed';
