export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function formatXP(xp: number): string {
  return `${xp.toLocaleString()} XP`;
}

export function formatElo(elo: number): string {
  return elo.toLocaleString();
}

export function formatAccuracy(decimal: number): string {
  return `${(decimal * 100).toFixed(1)}%`;
}

export function formatStreak(days: number): string {
  if (days === 0) return 'No streak';
  if (days === 1) return '1-day streak';
  return `${days}-day streak`;
}

export function formatOrdinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function formatEloDelta(delta: number): string {
  if (delta > 0) return `+${delta}`;
  return `${delta}`;
}
