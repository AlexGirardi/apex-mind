import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, Button, ProgressBar, Badge } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { useProgressStore, useAuthStore } from '@/stores';
import { getLevelForXP } from '@/lib/levels';
import { formatElo, formatStreak } from '@/lib/formatters';

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const { xp, elo, streak, dailyProgress } = useProgressStore();
  const levelInfo = getLevelForXP(xp);

  return (
    <ScreenContainer>
      <View style={styles.greeting}>
        <Text variant="h2">
          Good morning{user?.displayName ? `, ${user.displayName}` : ''}
        </Text>
        <Badge
          label={`Lv ${levelInfo.level} ${levelInfo.title}`}
          color={colors.accent.redLight}
          backgroundColor={colors.accent.redMuted}
        />
      </View>

      {/* Streak Banner */}
      <Card style={styles.streakCard}>
        <View style={styles.streakRow}>
          <Text variant="h3" color={colors.semantic.streak}>
            {formatStreak(streak.current)}
          </Text>
          <Text variant="mono" color={colors.semantic.streak}>
            Best: {streak.longest}
          </Text>
        </View>
      </Card>

      {/* Daily Progress */}
      <Card style={styles.section}>
        <Text variant="bodyMedium">Daily Progress</Text>
        <View style={styles.progressRow}>
          <Text variant="stat" color={colors.accent.red}>
            {dailyProgress.minutesTrained}
          </Text>
          <Text variant="body" color={colors.text.secondary}>
            / {dailyProgress.goalMinutes} min
          </Text>
        </View>
        <ProgressBar
          progress={dailyProgress.goalMinutes > 0 ? dailyProgress.minutesTrained / dailyProgress.goalMinutes : 0}
        />
      </Card>

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>ELO</Text>
          <Text variant="monoLarge">{formatElo(elo['quant-arena'])}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>XP</Text>
          <Text variant="monoLarge">{xp}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Sessions</Text>
          <Text variant="monoLarge">{dailyProgress.sessionsCompleted}</Text>
        </Card>
      </View>

      {/* Quick Start */}
      <Button
        label="Start Training"
        onPress={() => router.push('/(tabs)/train')}
        fullWidth
        size="lg"
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  greeting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[4],
  },
  streakCard: {
    marginBottom: spacing[4],
    backgroundColor: colors.semantic.streakMuted,
    borderColor: colors.semantic.streak,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  section: {
    marginBottom: spacing[4],
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing[1],
    marginVertical: spacing[2],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing[3],
    marginBottom: spacing[6],
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
});
