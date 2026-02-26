import { useEffect, useRef, useState, useCallback } from 'react';

export function useTimer(options?: { autoStart?: boolean }) {
  const [elapsed, setElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(options?.autoStart ?? false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setElapsed(0);
    setIsRunning(false);
  }, []);

  return { elapsed, isRunning, start, pause, reset };
}
