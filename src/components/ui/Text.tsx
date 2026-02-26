import React from 'react';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';
import { textStyles, type TextStyle as TextVariant } from '@/theme/typography';
import { colors } from '@/theme/colors';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  children: React.ReactNode;
}

export function Text({
  variant = 'body',
  color = colors.text.primary,
  align,
  style,
  children,
  ...rest
}: TextProps) {
  return (
    <RNText
      style={[textStyles[variant], { color }, align && { textAlign: align }, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
}
