/**
 * Text primitive.
 * Spec: docs/21-component-library.md ("Text"), docs/23-design-tokens.md
 *
 * All product text goes through this component so roles, Dynamic Type limits
 * and tabular figures stay consistent.
 */

import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';
import { maxFontSizeMultiplier, typography, type TypographyRole } from '../tokens';

export type TextColorRole =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'disabled'
  | 'inverse'
  | 'destructive'
  | 'onAccent';

/**
 * RN's `role` prop (ARIA) is omitted so Chrono can use `role` for typography
 * roles. Use `accessibilityRole` when an a11y role is required.
 */
export type TextProps = Omit<RNTextProps, 'role'> & {
  role?: TypographyRole;

  tone?: TextColorRole;
  /** Explicit color for accents (category dots, statuses, AI). */
  color?: string;
  align?: 'left' | 'center' | 'right';
};

export function Text({
  role = 'body',
  tone = 'primary',
  color,
  align,
  style,
  ...rest
}: TextProps) {
  const { color: tokens } = useTheme();

  return (
    <RNText
      maxFontSizeMultiplier={maxFontSizeMultiplier[role]}
      style={[typography[role], { color: color ?? tokens.text[tone] }, align ? { textAlign: align } : null, style]}
      {...rest}
    />
  );
}
