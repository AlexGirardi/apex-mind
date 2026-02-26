import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useAuthStore } from '@/stores';

const goalOptions = [
  { minutes: 5, label: '5 min', description: 'Quick warm-up' },
  { minutes: 10, label: '10 min', description: 'Steady growth' },
  { minutes: 15, label: '15 min', description: 'Dedicated learner' },
  { minutes: 20, label: '20 min', description: 'Serious athlete' },
];

export default function DailyGoalScreen() {
  const [selected, setSelected] = useState<number>(15);
  const { setOnboardingData, setOnboardingComplete } = useAuthStore();

  const handleStart = () => {
    setOnboardingData({ dailyGoalMinutes: selected });
    setOnboardingComplete();
    router.replace('/(tabs)');
  };

  return (
    <ScreenContainer>
      <ProgressBar progress={1.0} style={styles.progress} />

      <Text variant="h1" style={styles.title}>
        Set your daily goal
      </Text>

      <View style={styles.cards}>
        {goalOptions.map((opt) => (
          <Card
            key={opt.minutes}
            variant={selected === opt.minutes ? 'outlined' : 'default'}
            onPress={() => setSelected(opt.minutes)}
            style={selected === opt.minutes ? styles.selectedCard : undefined}
          >
            <View style={styles.cardRow}>
              <Text variant="h3">{opt.label}</Text>
              <Text variant="body" color={colors.text.secondary}>
                {opt.description}
              </Text>
            </View>
          </Card>
        ))}
      </View>

      <View style={styles.bottom}>
        <Button label="Start Training" onPress={handleStart} fullWidth />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progress: { marginBottom: spacing[6] },
  title: { marginBottom: spacing[6] },
  cards: { gap: spacing[3] },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  selectedCard: { borderColor: colors.accent.red },
  bottom: { marginTop: 'auto', paddingTop: spacing[6] },
});
