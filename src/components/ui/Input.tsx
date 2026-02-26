import React from 'react';
import { View, TextInput, StyleSheet, type TextInputProps } from 'react-native';
import { colors } from '@/theme/colors';
import { spacing, radii } from '@/theme/spacing';
import { fontFamilies, fontSizes } from '@/theme/typography';
import { Text } from './Text';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export function Input({ label, error, style, ...rest }: InputProps) {
  return (
    <View style={styles.container}>
      {label && (
        <Text variant="caption" color={colors.text.secondary} style={styles.label}>
          {label}
        </Text>
      )}
      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholderTextColor={colors.text.tertiary}
        selectionColor={colors.accent.red}
        {...rest}
      />
      {error && (
        <Text variant="caption" color={colors.semantic.incorrect} style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: spacing[1],
  },
  input: {
    backgroundColor: colors.bg.input,
    borderWidth: 1,
    borderColor: colors.border.subtle,
    borderRadius: radii.lg,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    color: colors.text.primary,
    fontFamily: fontFamilies.sans.regular,
    fontSize: fontSizes.base,
  },
  inputError: {
    borderColor: colors.semantic.incorrect,
  },
  error: {
    marginTop: spacing[1],
  },
});
