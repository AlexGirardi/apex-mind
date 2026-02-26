import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, Chip, Badge } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useProgressStore } from '@/stores';
import { formatElo } from '@/lib/formatters';
import type { Difficulty } from '@/types';

const difficulties: { id: Difficulty; label: string }[] = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
];

export default function QuantArenaHomeScreen() {
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const elo = useProgressStore((s) => s.elo['quant-arena']);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1">Quant Arena</Text>
        <Badge
          label={`ELO ${formatElo(elo)}`}
          color={colors.accent.redLight}
          backgroundColor={colors.accent.redMuted}
        />
      </View>

      <Text variant="bodyMedium" style={styles.sectionTitle}>
        Difficulty
      </Text>
      <View style={styles.chips}>
        {difficulties.map((d) => (
          <Chip
            key={d.id}
            label={d.label}
            selected={difficulty === d.id}
            onPress={() => setDifficulty(d.id)}
          />
        ))}
      </View>

      <Card style={styles.infoCard}>
        <Text variant="body" color={colors.text.secondary}>
          Solve probability, expected value, and game theory problems used in real quant interviews.
        </Text>
      </Card>

      <Button
        label="Start Session (20 Problems)"
        onPress={() => router.push('/(modules)/quant-arena/problem')}
        fullWidth
        size="lg"
      />

      <Button
        label="Back to Training"
        onPress={() => router.back()}
        variant="ghost"
        fullWidth
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[6],
  },
  sectionTitle: { marginBottom: spacing[2] },
  chips: { flexDirection: 'row', gap: spacing[2], marginBottom: spacing[6] },
  infoCard: { marginBottom: spacing[6] },
});
