import { ELO_K_FACTOR_ESTABLISHED, ELO_K_FACTOR_NEW, ELO_GAMES_THRESHOLD } from './constants';

export function getKFactor(gamesPlayed: number): number {
  if (gamesPlayed < ELO_GAMES_THRESHOLD) return ELO_K_FACTOR_NEW;
  return ELO_K_FACTOR_ESTABLISHED;
}

export function calculateExpectedScore(playerElo: number, problemElo: number): number {
  return 1 / (1 + Math.pow(10, (problemElo - playerElo) / 400));
}

export function calculateNewElo(
  currentElo: number,
  problemElo: number,
  isCorrect: boolean,
  gamesPlayed: number = 0,
): number {
  const expected = calculateExpectedScore(currentElo, problemElo);
  const actual = isCorrect ? 1 : 0;
  const k = getKFactor(gamesPlayed);
  return Math.round(currentElo + k * (actual - expected));
}
