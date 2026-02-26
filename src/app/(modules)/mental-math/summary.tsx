import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function MentalMathSummaryScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1">Blitz Complete!</Text>
      </View>

      <View style={styles.bigStat}>
        <Text variant="stat" color={colors.semantic.correct}>90%</Text>
        <Text variant="body" color={colors.text.secondary}>Accuracy</Text>
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Time</Text>
          <Text variant="mono">1:42</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Speed</Text>
          <Text variant="mono">11.6/min</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>XP</Text>
          <Text variant="mono" color={colors.semantic.xp}>+200</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Best Streak</Text>
          <Text variant="mono" color={colors.semantic.streak}>8</Text>
        </Card>
      </View>

      <View style={styles.actions}>
        <Button label="Play Again" onPress={() => router.replace('/(modules)/mental-math')} fullWidth />
        <Button label="Home" onPress={() => router.replace('/(tabs)')} variant="ghost" fullWidth />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'center', marginBottom: spacing[6] },
  bigStat: { alignItems: 'center', marginBottom: spacing[6] },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing[3], marginBottom: spacing[6] },
  statCard: { width: '47%', alignItems: 'center' },
  actions: { gap: spacing[2] },
});
