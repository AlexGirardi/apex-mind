import type { NBackMode, NBackTrial, NBackResponse, NBackSessionResult } from '@/types';

const GRID_POSITIONS = 9;
const LETTERS = ['C', 'H', 'K', 'L', 'Q', 'R', 'S', 'T'];
const TARGET_MATCH_RATE = 0.3;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateNBackSequence(
  nLevel: number,
  trialCount: number,
  mode: NBackMode,
): NBackTrial[] {
  const trials: NBackTrial[] = [];

  for (let i = 0; i < trialCount; i++) {
    let visualPosition = randomInt(0, GRID_POSITIONS - 1);
    let audioLetter = randomElement(LETTERS);
    let isVisualMatch = false;
    let isAudioMatch = false;

    if (i >= nLevel) {
      const shouldVisualMatch =
        (mode === 'visual' || mode === 'dual') && Math.random() < TARGET_MATCH_RATE;
      const shouldAudioMatch =
        (mode === 'auditory' || mode === 'dual') && Math.random() < TARGET_MATCH_RATE;

      if (shouldVisualMatch) {
        visualPosition = trials[i - nLevel].visualPosition;
        isVisualMatch = true;
      }
      if (shouldAudioMatch) {
        audioLetter = trials[i - nLevel].audioLetter;
        isAudioMatch = true;
      }

      // Verify non-matches are actually non-matches
      if (!shouldVisualMatch && visualPosition === trials[i - nLevel].visualPosition) {
        visualPosition = (visualPosition + 1) % GRID_POSITIONS;
      }
      if (!shouldAudioMatch && audioLetter === trials[i - nLevel].audioLetter) {
        const filtered = LETTERS.filter((l) => l !== trials[i - nLevel].audioLetter);
        audioLetter = randomElement(filtered);
      }
    }

    trials.push({ index: i, visualPosition, audioLetter, isVisualMatch, isAudioMatch });
  }

  return trials;
}

export function scoreNBackSession(
  trials: NBackTrial[],
  responses: NBackResponse[],
  mode: NBackMode,
): NBackSessionResult {
  let visualHits = 0;
  let visualMisses = 0;
  let visualFalseAlarms = 0;
  let audioHits = 0;
  let audioMisses = 0;
  let audioFalseAlarms = 0;

  for (const trial of trials) {
    const response = responses.find((r) => r.trialIndex === trial.index);
    const pressedVisual = response?.pressedVisual ?? false;
    const pressedAudio = response?.pressedAudio ?? false;

    if (mode === 'visual' || mode === 'dual') {
      if (trial.isVisualMatch && pressedVisual) visualHits++;
      else if (trial.isVisualMatch && !pressedVisual) visualMisses++;
      else if (!trial.isVisualMatch && pressedVisual) visualFalseAlarms++;
    }

    if (mode === 'auditory' || mode === 'dual') {
      if (trial.isAudioMatch && pressedAudio) audioHits++;
      else if (trial.isAudioMatch && !pressedAudio) audioMisses++;
      else if (!trial.isAudioMatch && pressedAudio) audioFalseAlarms++;
    }
  }

  const totalTargets = visualHits + visualMisses + audioHits + audioMisses;
  const totalHits = visualHits + audioHits;
  const accuracy = totalTargets > 0 ? totalHits / totalTargets : 0;

  return {
    nLevel: 0, // set by caller
    mode,
    totalTrials: trials.length,
    visualHits,
    visualMisses,
    visualFalseAlarms,
    audioHits,
    audioMisses,
    audioFalseAlarms,
    accuracy,
    shouldLevelUp: accuracy >= 0.8,
    shouldLevelDown: accuracy < 0.5,
  };
}
