export type NBackMode = 'visual' | 'auditory' | 'dual';

export interface NBackTrial {
  index: number;
  visualPosition: number;
  audioLetter: string;
  isVisualMatch: boolean;
  isAudioMatch: boolean;
}

export interface NBackResponse {
  trialIndex: number;
  pressedVisual: boolean;
  pressedAudio: boolean;
  visualCorrect: boolean;
  audioCorrect: boolean;
  reactionTime: number;
}

export interface NBackSessionResult {
  nLevel: number;
  mode: NBackMode;
  totalTrials: number;
  visualHits: number;
  visualMisses: number;
  visualFalseAlarms: number;
  audioHits: number;
  audioMisses: number;
  audioFalseAlarms: number;
  accuracy: number;
  shouldLevelUp: boolean;
  shouldLevelDown: boolean;
}
