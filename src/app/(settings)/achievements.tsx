import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const sampleAchievements = [
  { id: '1', name: 'First Steps', desc: 'Complete your first session', unlocked: true },
  { id: '2', name: 'Week Warrior', desc: 'Maintain a 7-day streak', unlocked: false },
  { id: '3', name: 'Speed Demon', desc: 'Solve 10 problems in under 60 seconds', unlocked: false },
  { id: '4', name: 'Perfectionist', desc: 'Get 100% accuracy in a session', unlocked: false },
  { id: '5', name: 'ELO Climber', desc: 'Reach ELO 1500', unlocked: false },
  { id: '6', name: 'N-Back Master', desc: 'Reach N=5 in Dual N-Back', unlocked: false },
];

export default function AchievementsScreen() {
  const unlocked = sampleAchievements.filter((a) => a.unlocked).length;

  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Achievements
      </Text>

      <Text variant="body" color={colors.text.secondary} style={styles.count}>
        {unlocked} / {sampleAchievements.length}
      </Text>
      <ProgressBar progress={unlocked / sampleAchievements.length} style={styles.bar} />

      <View style={styles.grid}>
        {sampleAchievements.map((achievement) => (
          <Card
            key={achievement.id}
            style={[styles.badge, !achievement.unlocked ? styles.locked : undefined].filter(Boolean) as import('react-native').ViewStyle[]}
          >
            <Text variant="bodyMedium" color={achievement.unlocked ? colors.text.primary : colors.text.tertiary}>
              {achievement.name}
            </Text>
            <Text variant="caption" color={colors.text.tertiary}>
              {achievement.desc}
            </Text>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[2] },
  count: { marginBottom: spacing[2] },
  bar: { marginBottom: spacing[6] },
  grid: { gap: spacing[3] },
  badge: { gap: spacing[1] },
  locked: { opacity: 0.4 },
});
