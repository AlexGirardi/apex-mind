import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/layout';
import { Text, Card } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

export default function CompeteScreen() {
  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Compete
      </Text>

      <Card style={styles.leaderboardCard}>
        <Text variant="h3">Leaderboard</Text>
        <Text variant="body" color={colors.text.secondary} style={styles.desc}>
          Global rankings coming soon. Train hard and climb the ranks.
        </Text>

        {/* Placeholder leaderboard entries */}
        {[1, 2, 3, 4, 5].map((rank) => (
          <View key={rank} style={styles.entry}>
            <Text variant="mono" color={colors.text.tertiary}>
              #{rank}
            </Text>
            <View style={styles.entryInfo}>
              <Text variant="bodyMedium">Player {rank}</Text>
              <Text variant="mono" color={colors.text.secondary}>
                {1500 - rank * 30} ELO
              </Text>
            </View>
          </View>
        ))}
      </Card>

      <Card>
        <Text variant="h3">Challenges</Text>
        <Text variant="body" color={colors.text.secondary} style={styles.desc}>
          1v1 challenges and tournaments coming in Phase 2.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[6] },
  leaderboardCard: { marginBottom: spacing[4] },
  desc: { marginTop: spacing[1], marginBottom: spacing[4] },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
    paddingVertical: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.border.subtle,
  },
  entryInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
