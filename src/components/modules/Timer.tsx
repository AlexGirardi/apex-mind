import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { Text } from '@/components/ui/Text';
import { formatTime } from '@/lib/formatters';

interface TimerProps {
  totalSeconds: number;
  onComplete?: () => void;
  isPaused?: boolean;
  variant?: 'countdown' | 'countup';
}

export function Timer({
  totalSeconds,
  onComplete,
  isPaused = false,
  variant = 'countdown',
}: TimerProps) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isPaused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 1;
        if (variant === 'countdown' && next >= totalSeconds) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          onComplete?.();
          return totalSeconds;
        }
        return next;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, totalSeconds, variant, onComplete]);

  const displaySeconds = variant === 'countdown' ? totalSeconds - elapsed : elapsed;
  const progress = variant === 'countdown' ? elapsed / totalSeconds : 0;

  const timerColor =
    variant === 'countdown' && progress > 0.8
      ? colors.semantic.incorrect
      : variant === 'countdown' && progress > 0.6
        ? colors.semantic.streak
        : colors.text.primary;

  return (
    <View style={styles.container}>
      <Text variant="monoLarge" color={timerColor}>
        {formatTime(Math.max(0, displaySeconds))}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
