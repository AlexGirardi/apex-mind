import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, Badge } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useProgressStore } from '@/stores';
import { formatElo } from '@/lib/formatters';

const modules = [
  {
    id: 'quant-arena' as const,
    name: 'Quant Arena',
    description: 'Probability, EV, and market-making puzzles',
    route: '/(modules)/quant-arena',
  },
  {
    id: 'mental-math' as const,
    name: 'Mental Math Blitz',
    description: 'Speed arithmetic across 5 difficulty tiers',
    route: '/(modules)/mental-math',
  },
  {
    id: 'dual-n-back' as const,
    name: 'Dual N-Back',
    description: 'Working memory training with proven IQ transfer',
    route: '/(modules)/dual-n-back',
  },
];

export default function TrainScreen() {
  const elo = useProgressStore((s) => s.elo);

  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Training Modules
      </Text>

      <View style={styles.cards}>
        {modules.map((mod) => (
          <Card key={mod.id} onPress={() => router.push(mod.route as any)}>
            <View style={styles.cardHeader}>
              <Text variant="h3">{mod.name}</Text>
              <Badge
                label={`ELO ${formatElo(elo[mod.id])}`}
                color={colors.accent.redLight}
                backgroundColor={colors.accent.redMuted}
              />
            </View>
            <Text variant="body" color={colors.text.secondary} style={styles.desc}>
              {mod.description}
            </Text>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[6] },
  cards: { gap: spacing[4] },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  desc: { marginTop: spacing[1] },
});
