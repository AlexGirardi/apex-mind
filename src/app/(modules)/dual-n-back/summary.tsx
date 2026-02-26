import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '@/components/layout';
import { Text, Button, Card } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function DualNBackSummaryScreen() {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text variant="h1">Session Complete</Text>
      </View>

      <View style={styles.bigStat}>
        <Text variant="stat" color={colors.semantic.correct}>
          75%
        </Text>
        <Text variant="body" color={colors.text.secondary}>
          Overall Accuracy
        </Text>
      </View>

      <View style={styles.statsGrid}>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Visual Hits</Text>
          <Text variant="mono">5/6</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>Audio Hits</Text>
          <Text variant="mono">4/6</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>False Alarms</Text>
          <Text variant="mono">2</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text variant="caption" color={colors.text.secondary}>N-Level</Text>
          <Text variant="mono" color={colors.semantic.correct}>Maintained</Text>
        </Card>
      </View>

      <Card style={styles.tip}>
        <Text variant="bodyMedium" color={colors.semantic.info}>
          Tip: Try to focus on patterns rather than individual items. Regular practice improves working memory.
        </Text>
      </Card>

      <View style={styles.actions}>
        <Button label="Play Again" onPress={() => router.replace('/(modules)/dual-n-back')} fullWidth />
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
  tip: { marginBottom: spacing[6] },
  actions: { gap: spacing[2] },
});
