export const fontFamilies = {
  sans: {
    regular: 'SpaceGrotesk-Regular',
    medium: 'SpaceGrotesk-Medium',
    bold: 'SpaceGrotesk-Bold',
  },
  mono: {
    regular: 'JetBrainsMono-Regular',
    bold: 'JetBrainsMono-Bold',
  },
} as const;

export const fontSizes = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  '2xl': 30,
  '3xl': 36,
  '4xl': 48,
} as const;

export const lineHeights = {
  tight: 1.1,
  normal: 1.4,
  relaxed: 1.6,
} as const;

export const textStyles = {
  h1: {
    fontFamily: fontFamilies.sans.bold,
    fontSize: fontSizes['3xl'],
    lineHeight: fontSizes['3xl'] * lineHeights.tight,
  },
  h2: {
    fontFamily: fontFamilies.sans.bold,
    fontSize: fontSizes['2xl'],
    lineHeight: fontSizes['2xl'] * lineHeights.tight,
  },
  h3: {
    fontFamily: fontFamilies.sans.medium,
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * lineHeights.tight,
  },
  body: {
    fontFamily: fontFamilies.sans.regular,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
  },
  bodyMedium: {
    fontFamily: fontFamilies.sans.medium,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
  },
  caption: {
    fontFamily: fontFamilies.sans.regular,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
  },
  mono: {
    fontFamily: fontFamilies.mono.regular,
    fontSize: fontSizes.base,
  },
  monoLarge: {
    fontFamily: fontFamilies.mono.bold,
    fontSize: fontSizes['2xl'],
  },
  stat: {
    fontFamily: fontFamilies.mono.bold,
    fontSize: fontSizes['4xl'],
    lineHeight: fontSizes['4xl'] * lineHeights.tight,
  },
} as const;

export type TextStyle = keyof typeof textStyles;
