/**
 * TextField primitive.
 * Spec: docs/21-component-library.md ("TextField")
 */

import React, { useState } from 'react';
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { maxFontSizeMultiplier, radius, space, typography } from '@/design/tokens';

export type TextFieldProps = TextInputProps & {
  label?: string;
  error?: string;
  /** Larger title-style input used by the Task Editor. */
  emphasis?: 'default' | 'title';
};

export function TextField({
  label,
  error,
  emphasis = 'default',
  style,
  onFocus,
  onBlur,
  editable = true,
  ...rest
}: TextFieldProps) {
  const { color } = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? color.accent.danger
    : focused
      ? color.accent.primary
      : color.border.default;

  return (
    <View style={styles.wrapper}>
      {label ? (
        <Text role="metadata" tone="secondary">
          {label}
        </Text>
      ) : null}

      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={color.text.tertiary}
        maxFontSizeMultiplier={maxFontSizeMultiplier.body}
        editable={editable}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          emphasis === 'title' ? typography.title : typography.body,
          styles.input,
          {
            color: editable ? color.text.primary : color.text.disabled,
            backgroundColor: color.surface.quiet,
            borderColor,
          },
          style,
        ]}
        {...rest}
      />

      {error ? (
        <Text role="caption" tone="destructive">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: space.xxs + 2,
  },
  input: {
    minHeight: 44,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs + 2,
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
  },
});
