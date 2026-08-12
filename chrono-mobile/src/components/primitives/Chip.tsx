/**
 * Chip primitive.
 * Spec: docs/21-component-library.md ("Chip")
 *
 * Variants: neutral, selected, category, warning, ai.
 */

import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';

export type ChipVariant = 'neutral' | 'selected' | 'category' | 'warning' | 'ai';

export type ChipProps = {
  label: string;
  variant?: ChipVariant;
  /** Category accent color; renders a leading dot. */
  accentColor?: string;
  icon?: IconName;
  onPress?: () => void;
  selected?: boolean;
  accessibilityHint?: string;
};

export function Chip({
  label,
  variant = 'neutral',
  accentColor,
  icon,
  onPress,
  selected = false,
  accessibilityHint,
}: ChipProps) {
  const { color } = useTheme();
  const resolved: ChipVariant = selected ? 'selected' : variant;

  const background = (() => {
    switch (resolved) {
      case 'selected':
        return color.accent.primary;
      case 'warning':
        return color.surface.warning;
      case 'ai':
        return color.surface.ai;
      default:
        return color.surface.quiet;
    }
  })();

  const foreground = (() => {
    switch (resolved) {
      case 'selected':
        return color.text.onAccent;
      case 'warning':
        return color.accent.warning;
      case 'ai':
        return color.accent.ai;
      default:
        return color.text.secondary;
    }
  })();

  const content = (
    <View style={styles.row}>
      {accentColor ? (
        <View style={[styles.dot, { backgroundColor: accentColor }]} />
      ) : icon ? (
        <Icon name={icon} size="xs" color={foreground} />
      ) : null}
      <Text role="metadata" color={foreground} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );

  if (!onPress) {
    return <View style={[styles.chip, { backgroundColor: background }]}>{content}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ selected: resolved === 'selected' }}
      onPress={() => {
        haptic('press');
        onPress();
      }}
      style={({ pressed }) => [
        styles.chip,
        { backgroundColor: background, opacity: pressed ? 0.8 : 1 },
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 30,
    paddingHorizontal: space.sm,
    paddingVertical: space.xxs + 2,
    borderRadius: radius.full,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxs + 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
  },
});
