import type { MathOperation, MathTier, Problem } from '@/types';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateDistractors(correct: number, count: number = 3): string[] {
  const distractors = new Set<number>();
  while (distractors.size < count) {
    const offset = randomInt(-10, 10) || 1;
    const d = correct + offset * randomInt(1, 3);
    if (d !== correct && d >= 0) distractors.add(d);
  }
  return Array.from(distractors).map(String);
}

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function generateArithmeticProblem(tier: MathTier): Problem {
  let a: number, b: number, correct: number, question: string, operation: MathOperation;

  switch (tier) {
    case 'tier1': {
      a = randomInt(10, 99);
      b = randomInt(2, 9);
      const ops: MathOperation[] = ['addition', 'subtraction', 'multiplication'];
      operation = ops[randomInt(0, 2)];
      if (operation === 'addition') {
        correct = a + b;
        question = `${a} + ${b}`;
      } else if (operation === 'subtraction') {
        correct = a - b;
        question = `${a} - ${b}`;
      } else {
        correct = a * b;
        question = `${a} × ${b}`;
      }
      break;
    }
    case 'tier2': {
      a = randomInt(10, 99);
      b = randomInt(10, 99);
      operation = Math.random() < 0.5 ? 'addition' : 'multiplication';
      if (operation === 'addition') {
        correct = a + b;
        question = `${a} + ${b}`;
      } else {
        correct = a * b;
        question = `${a} × ${b}`;
      }
      break;
    }
    case 'tier3': {
      a = randomInt(100, 999);
      b = randomInt(10, 99);
      operation = Math.random() < 0.5 ? 'multiplication' : 'addition';
      if (operation === 'multiplication') {
        correct = a * b;
        question = `${a} × ${b}`;
      } else {
        correct = a + b;
        question = `${a} + ${b}`;
      }
      break;
    }
    case 'tier4': {
      const pct = randomInt(5, 50);
      const base = randomInt(100, 9999);
      correct = Math.round((pct / 100) * base);
      question = `${pct}% of ${base.toLocaleString()}`;
      operation = 'percentage';
      break;
    }
    case 'tier5':
    default: {
      const allOps: MathOperation[] = ['addition', 'subtraction', 'multiplication', 'division'];
      operation = allOps[randomInt(0, 3)];
      a = randomInt(10, 999);
      b = randomInt(2, 99);
      if (operation === 'addition') {
        correct = a + b;
        question = `${a} + ${b}`;
      } else if (operation === 'subtraction') {
        correct = a - b;
        question = `${a} - ${b}`;
      } else if (operation === 'multiplication') {
        correct = a * b;
        question = `${a} × ${b}`;
      } else {
        correct = a;
        a = a * b;
        question = `${a} ÷ ${b}`;
      }
      break;
    }
  }

  const distractors = generateDistractors(correct);
  const options = shuffleArray([String(correct), ...distractors]);

  return {
    id: `math-${Date.now()}-${randomInt(1000, 9999)}`,
    moduleType: 'mental-math',
    category: 'arithmetic',
    difficulty: tier === 'tier1' || tier === 'tier2' ? 'easy' : tier === 'tier3' ? 'medium' : 'hard',
    question,
    options,
    correctAnswer: String(correct),
    explanation: `${question} = ${correct}`,
    eloRating: tier === 'tier1' ? 800 : tier === 'tier2' ? 1000 : tier === 'tier3' ? 1200 : tier === 'tier4' ? 1400 : 1600,
    timeLimit: 10,
    tags: [operation, tier],
  };
}
