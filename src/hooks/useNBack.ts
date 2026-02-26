import { useState, useCallback, useRef, useEffect } from 'react';
import { generateNBackSequence, scoreNBackSession } from '@/lib/nback-engine';
import { useSessionStore } from '@/stores';
import {
  NBACK_TRIALS_PER_SESSION,
  NBACK_TRIAL_DURATION_MS,
  NBACK_INTER_TRIAL_MS,
} from '@/lib/constants';
import type { NBackMode, NBackTrial, NBackResponse, NBackSessionResult } from '@/types';

interface UseNBackOptions {
  nLevel?: number;
  mode?: NBackMode;
  trialCount?: number;
  onComplete?: (result: NBackSessionResult) => void;
}

type NBackPhase = 'idle' | 'stimulus' | 'inter' | 'complete';

export function useNBack({
  nLevel = 2,
  mode = 'dual',
  trialCount = NBACK_TRIALS_PER_SESSION,
  onComplete,
}: UseNBackOptions = {}) {
  const [trials] = useState<NBackTrial[]>(() =>
    generateNBackSequence(nLevel, trialCount, mode),
  );
  const [currentTrialIndex, setCurrentTrialIndex] = useState(0);
  const [phase, setPhase] = useState<NBackPhase>('idle');
  const [responses, setResponses] = useState<NBackResponse[]>([]);
  const [result, setResult] = useState<NBackSessionResult | null>(null);

  const trialStartTime = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const currentTrial = currentTrialIndex < trials.length ? trials[currentTrialIndex] : null;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const advanceTrial = useCallback(() => {
    const nextIndex = currentTrialIndex + 1;

    if (nextIndex >= trials.length) {
      setPhase('complete');
      const sessionResult = scoreNBackSession(trials, responses, mode);
      sessionResult.nLevel = nLevel;
      setResult(sessionResult);
      onComplete?.(sessionResult);
      return;
    }

    setPhase('inter');
    timerRef.current = setTimeout(() => {
      setCurrentTrialIndex(nextIndex);
      setPhase('stimulus');
      trialStartTime.current = Date.now();

      timerRef.current = setTimeout(() => {
        advanceTrial();
      }, NBACK_TRIAL_DURATION_MS);
    }, NBACK_INTER_TRIAL_MS);
  }, [currentTrialIndex, trials, responses, mode, nLevel, onComplete]);

  const start = useCallback(() => {
    setCurrentTrialIndex(0);
    setResponses([]);
    setResult(null);
    setPhase('stimulus');
    trialStartTime.current = Date.now();

    timerRef.current = setTimeout(() => {
      advanceTrial();
    }, NBACK_TRIAL_DURATION_MS);
  }, [advanceTrial]);

  const respondVisual = useCallback(() => {
    if (phase !== 'stimulus' || !currentTrial) return;

    setResponses((prev) => {
      const existing = prev.find((r) => r.trialIndex === currentTrial.index);
      if (existing) {
        return prev.map((r) =>
          r.trialIndex === currentTrial.index
            ? { ...r, pressedVisual: true }
            : r,
        );
      }
      return [
        ...prev,
        {
          trialIndex: currentTrial.index,
          pressedVisual: true,
          pressedAudio: false,
          visualCorrect: currentTrial.isVisualMatch,
          audioCorrect: false,
          reactionTime: Date.now() - trialStartTime.current,
        },
      ];
    });
  }, [phase, currentTrial]);

  const respondAudio = useCallback(() => {
    if (phase !== 'stimulus' || !currentTrial) return;

    setResponses((prev) => {
      const existing = prev.find((r) => r.trialIndex === currentTrial.index);
      if (existing) {
        return prev.map((r) =>
          r.trialIndex === currentTrial.index
            ? { ...r, pressedAudio: true }
            : r,
        );
      }
      return [
        ...prev,
        {
          trialIndex: currentTrial.index,
          pressedVisual: false,
          pressedAudio: true,
          visualCorrect: false,
          audioCorrect: currentTrial.isAudioMatch,
          reactionTime: Date.now() - trialStartTime.current,
        },
      ];
    });
  }, [phase, currentTrial]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  return {
    trials,
    currentTrial,
    currentTrialIndex,
    phase,
    responses,
    result,
    start,
    respondVisual,
    respondAudio,
  };
}
