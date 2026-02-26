import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/layout';
import { Text, Card } from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';

const tips = [
  { title: 'Mental Math Shortcuts', desc: 'Techniques for fast multiplication and division' },
  { title: 'N-Back Training Guide', desc: 'How to improve your working memory effectively' },
  { title: 'Probability Fundamentals', desc: 'Core concepts for quant interview prep' },
  { title: 'Problem-Solving Strategies', desc: 'Systematic approaches to complex puzzles' },
];

export default function LearnScreen() {
  return (
    <ScreenContainer>
      <Text variant="h1" style={styles.title}>
        Knowledge Base
      </Text>

      <Card style={styles.banner}>
        <Text variant="h3">Courses Coming Soon</Text>
        <Text variant="body" color={colors.text.secondary} style={styles.bannerDesc}>
          Full learning paths with spaced repetition will be available in Phase 2.
        </Text>
      </Card>

      <Text variant="h3" style={styles.sectionTitle}>
        Training Tips
      </Text>

      <View style={styles.cards}>
        {tips.map((tip) => (
          <Card key={tip.title}>
            <Text variant="bodyMedium">{tip.title}</Text>
            <Text variant="caption" color={colors.text.secondary}>
              {tip.desc}
            </Text>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { marginBottom: spacing[6] },
  banner: {
    marginBottom: spacing[6],
    borderColor: colors.accent.redMuted,
  },
  bannerDesc: { marginTop: spacing[1] },
  sectionTitle: { marginBottom: spacing[3] },
  cards: { gap: spacing[3] },
});
