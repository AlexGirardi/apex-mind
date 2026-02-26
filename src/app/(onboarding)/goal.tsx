import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card } from '@/components/ui';
import { ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useAuthStore } from '@/stores';
import type { UserGoal } from '@/types';

const goals: { id: UserGoal; title: string; description: string }[] = [
  {
    id: 'quant_interview',
    title: 'Quant Trading Interview',
    description: 'Prepare for Jane Street, Citadel, Jump Trading interviews',
  },
  {
    id: 'stem_career',
    title: 'STEM Career',
    description: 'Sharpen quantitative reasoning for tech & science roles',
  },
  {
    id: 'self_improvement',
    title: 'Self Improvement',
    description: 'Train your brain and boost cognitive performance',
  },
];

export default function OnboardingGoalScreen() {
  const [selected, setSelected] = useState<UserGoal | null>(null);
  const setOnboardingData = useAuthStore((s) => s.setOnboardingData);

  const handleContinue = () => {
    if (!selected) return;
    setOnboardingData({ selectedGoal: selected });
    router.push('/(onboarding)/diagnostic');
  };

  return (
    <ScreenContainer>
      <ProgressBar progress={0.33} style={styles.progress} />

      <Text variant="h1" style={styles.title}>
        What's your primary goal?
      </Text>

      <View style={styles.cards}>
        {goals.map((goal) => (
          <Card
            key={goal.id}
            variant={selected === goal.id ? 'outlined' : 'default'}
            onPress={() => setSelected(goal.id)}
            style={selected === goal.id ? styles.selectedCard : undefined}
          >
            <Text variant="h3">{goal.title}</Text>
            <Text variant="body" color={colors.text.secondary} style={styles.desc}>
              {goal.description}
            </Text>
          </Card>
        ))}
      </View>

      <View style={styles.bottom}>
        <Button
          label="Continue"
          onPress={handleContinue}
          fullWidth
          disabled={!selected}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  progress: { marginBottom: spacing[6] },
  title: { marginBottom: spacing[6] },
  cards: { gap: spacing[3] },
  desc: { marginTop: spacing[1] },
  selectedCard: { borderColor: colors.accent.red },
  bottom: { marginTop: 'auto', paddingTop: spacing[6] },
});
