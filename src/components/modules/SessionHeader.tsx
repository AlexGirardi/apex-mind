import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { Text } from '@/components/ui/Text';

interface SessionHeaderProps {
  current: number;
  total: number;
  streak?: number;
}

export function SessionHeader({ current, total, streak = 0 }: SessionHeaderProps) {
  return (
    <View style={styles.container}>
      <Text variant="bodyMedium" color={colors.text.secondary}>
        {current} / {total}
      </Text>
      {streak > 0 && (
        <Text variant="bodyMedium" color={colors.semantic.streak}>
          {streak} streak
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing[2],
  },
});
