export { colors } from './colors';
export { fontFamilies, fontSizes, lineHeights, textStyles } from './typography';
export { spacing, radii, screenPadding } from './spacing';
export { springConfig, timingConfig } from './animations';

import { colors } from './colors';
import { textStyles } from './typography';
import { spacing, radii } from './spacing';

export const theme = {
  colors,
  typography: textStyles,
  spacing,
  radii,
} as const;

export type Theme = typeof theme;
