/**
 * SegmentedControl primitive.
 * Spec: docs/21-component-library.md ("SegmentedControl")
 *
 * Used by the Calendar view selector and Insights period selector.
 */

import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';

export type SegmentOption<T extends string> = {
  value: T;
  label: string;
};

export type SegmentedControlProps<T extends string> = {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedControlProps<T>) {
  const { color } = useTheme();

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[styles.track, { backgroundColor: color.surface.quiet }]}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{ selected }}
            onPress={() => {
              if (!selected) haptic('press');
              onChange(option.value);
            }}
            style={[
              styles.segment,
              selected
                ? {
                    backgroundColor: color.surface.elevated,
                    borderColor: color.border.subtle,
                    borderWidth: StyleSheet.hairlineWidth * 1.5,
                  }
                : null,
            ]}
          >
            <Text
              role="metadata"
              tone={selected ? 'primary' : 'secondary'}
              numberOfLines={1}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: radius.full,
    gap: 2,
  },
  segment: {
    flex: 1,
    minHeight: 34,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xs,
    borderRadius: radius.full,
  },
});
