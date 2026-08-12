/**
 * Free time block.
 * Spec: docs/09-today-screen.md ("Free Time Blocks")
 *
 * Visible but quiet. Communicates capacity and is tappable for creation.
 */

import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import type { FreeTimeBlock } from '@/types/timeline';
import { formatMinuteOfDay } from '@/utils/dates/dates';
import { formatDuration } from '@/utils/duration/duration';

export type FreeTimeBlockViewProps = {
  block: FreeTimeBlock;
  use24HourTime?: boolean;
  height?: number;
  onPress?: (startMinute: number) => void;
};

/** Quiet suggestions only for windows long enough to be useful. */
export function suggestionForBlock(block: FreeTimeBlock): string | undefined {
  if (block.suggestion) return block.suggestion;
  if (block.durationMinutes >= 90) return 'Deep work opportunity';
  if (block.durationMinutes >= 45) return 'Good window for reading';
  return undefined;
}

export function FreeTimeBlockView({
  block,
  use24HourTime = false,
  height,
  onPress,
}: FreeTimeBlockViewProps) {
  const { color } = useTheme();
  const suggestion = suggestionForBlock(block);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${formatDuration(block.durationMinutes)} free at ${formatMinuteOfDay(
        block.startMinute,
        use24HourTime,
      )}.`}
      accessibilityHint="Double tap to add a task in this window"
      onPress={() => onPress?.(block.startMinute)}
      style={[
        styles.block,
        {
          backgroundColor: color.surface.quiet,
          borderColor: color.border.subtle,
          minHeight: height ? Math.max(36, height) : 44,
        },
      ]}
    >
      <Text role="metadata" tone="tertiary">
        {formatDuration(block.durationMinutes)} free
      </Text>
      {suggestion ? (
        <Text role="caption" tone="tertiary">
          {suggestion}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  block: {
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth * 1.5,
    borderStyle: 'dashed',
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
    justifyContent: 'center',
    gap: 2,
  },
});
