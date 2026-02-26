import React, { useState, useEffect, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button } from '@/components/ui';
import { NBackGrid } from '@/components/modules/NBackGrid';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { generateNBackSequence } from '@/lib/nback-engine';
import { NBACK_TRIALS_PER_SESSION, NBACK_TRIAL_DURATION_MS } from '@/lib/constants';
import type { NBackTrial } from '@/types';

export default function DualNBackGameScreen() {
  const [trials] = useState(() => generateNBackSequence(2, NBACK_TRIALS_PER_SESSION, 'dual'));
  const [currentTrial, setCurrentTrial] = useState(0);
  const [activePosition, setActivePosition] = useState<number | null>(null);

  useEffect(() => {
    if (currentTrial >= trials.length) {
      router.replace('/(modules)/dual-n-back/summary');
      return;
    }

    const trial = trials[currentTrial];
    setActivePosition(trial.visualPosition);

    const timer = setTimeout(() => {
      setActivePosition(null);
      setTimeout(() => {
        setCurrentTrial((prev) => prev + 1);
      }, 500);
    }, NBACK_TRIAL_DURATION_MS);

    return () => clearTimeout(timer);
  }, [currentTrial, trials]);

  return (
    <ScreenContainer scrollable={false} padded>
      <View style={styles.header}>
        <Text variant="bodyMedium" color={colors.text.secondary}>
          Trial {Math.min(currentTrial + 1, NBACK_TRIALS_PER_SESSION)} / {NBACK_TRIALS_PER_SESSION}
        </Text>
        <Text variant="mono" color={colors.accent.red}>
          N = 2
        </Text>
      </View>

      <View style={styles.gridArea}>
        <NBackGrid activePosition={activePosition} />
      </View>

      <View style={styles.buttons}>
        <Button
          label="Position Match"
          onPress={() => {/* TODO: record response */}}
          variant="secondary"
          size="lg"
        />
        <Button
          label="Sound Match"
          onPress={() => {/* TODO: record response */}}
          variant="secondary"
          size="lg"
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
  gridArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing[3],
    paddingBottom: spacing[4],
  },
});
