/**
 * Toggle primitive.
 * Spec: docs/21-component-library.md ("Toggle")
 *
 * VoiceOver announces the current value; description is optional.
 */

import React from 'react';
import { StyleSheet, Switch, View } from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';

export type ToggleProps = {
  label: string;
  description?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
};

export function Toggle({ label, description, value, onValueChange, disabled }: ToggleProps) {
  const { color } = useTheme();

  return (
    <View style={styles.row}>
      <View style={styles.copy}>
        <Text role="body">{label}</Text>
        {description ? (
          <Text role="metadata" tone="secondary">
            {description}
          </Text>
        ) : null}
      </View>

      <Switch
        accessibilityLabel={label}
        accessibilityHint={description}
        value={value}
        disabled={disabled}
        onValueChange={(next) => {
          haptic('press');
          onValueChange(next);
        }}
        trackColor={{ false: color.surface.quiet, true: color.accent.primary }}
        thumbColor={color.background.elevated}
        ios_backgroundColor={color.surface.quiet}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    minHeight: 44,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
});
