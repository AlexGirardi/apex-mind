import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/layout';
import { Text, Card, ProgressBar } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function AnalyticsScreen() {
  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Your Progress
      </Text>

      <Card style={styles.card}>
        <Text variant="bodyMedium">ELO Over Time</Text>
        <View style={styles.chartPlaceholder}>
          <Text variant="caption" color={colors.text.tertiary}>
            Chart will render here with victory-native
          </Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text variant="bodyMedium">Sessions This Week</Text>
        <View style={styles.chartPlaceholder}>
          <Text variant="caption" color={colors.text.tertiary}>
            Bar chart placeholder
          </Text>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text variant="bodyMedium">Module Breakdown</Text>
        <View style={styles.moduleRow}>
          <Text variant="body">Quant Arena</Text>
          <ProgressBar progress={0.7} style={styles.bar} />
        </View>
        <View style={styles.moduleRow}>
          <Text variant="body">Mental Math</Text>
          <ProgressBar progress={0.5} color={colors.semantic.streak} style={styles.bar} />
        </View>
        <View style={styles.moduleRow}>
          <Text variant="body">Dual N-Back</Text>
          <ProgressBar progress={0.3} color={colors.semantic.info} style={styles.bar} />
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[6] },
  card: { marginBottom: spacing[4] },
  chartPlaceholder: {
    height: 120,
    backgroundColor: colors.bg.tertiary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing[3],
  },
  moduleRow: { marginTop: spacing[3] },
  bar: { marginTop: spacing[1] },
});
