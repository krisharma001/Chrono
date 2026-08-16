/**
 * TaskCard (TimelineItemCard variant).
 * Spec: docs/09-today-screen.md ("Task Cards"), docs/21-component-library.md
 *
 * Shared behavior across Today and Calendar: category accent, completion
 * control, priority without color-only signalling, conflict state, sync state,
 * active/next emphasis, and a full VoiceOver label.
 */

import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Material } from '@/design/materials/Material';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { priorityMeta, radius, space } from '@/design/tokens';
import { haptic } from '@/design/haptics/haptics';
import type { TimelineItem } from '@/types/timeline';
import { MIN_CARD_HEIGHT } from '@/types/timeline';
import { formatTimeRange } from '@/utils/dates/dates';
import {
  formatDuration,
  formatOverdueBy,
  formatRemaining,
  formatStartsIn,
} from '@/utils/duration/duration';

export type TaskCardState = 'default' | 'active' | 'next' | 'overdue' | 'completed';

export type TaskCardProps = {
  item: TimelineItem;
  state?: TaskCardState;
  conflicted?: boolean;
  /** Minutes relative to now: remaining when active, until start when next. */
  relativeMinutes?: number;
  use24HourTime?: boolean;
  height?: number;
  onPress?: () => void;
  onToggleComplete?: () => void;
  onLongPress?: () => void;
  onStartFocus?: () => void;
  manipulating?: boolean;
  onMoveEarlier?: () => void;
  onMoveLater?: () => void;
  onShorten?: () => void;
  onLengthen?: () => void;
};

/** VoiceOver label per docs/03-design-system.md ("VoiceOver"). */
export function buildTaskAccessibilityLabel(
  item: TimelineItem,
  state: TaskCardState,
  relativeMinutes: number | undefined,
  use24HourTime: boolean,
  conflicted: boolean,
): string {
  const parts = ['Task.', `${item.title}.`, `${formatTimeRange(item.startMinute, item.durationMinutes, use24HourTime)}.`];

  if (item.priority) parts.push(`${priorityMeta[item.priority].label}.`);
  if (state === 'active' && relativeMinutes !== undefined) parts.push(`${formatRemaining(relativeMinutes)}.`);
  if (state === 'next' && relativeMinutes !== undefined) parts.push(`${formatStartsIn(relativeMinutes)}.`);
  if (state === 'overdue' && relativeMinutes !== undefined) parts.push(`${formatOverdueBy(relativeMinutes)}.`);
  if (state === 'completed') parts.push('Completed.');
  if (conflicted) parts.push('Has a scheduling conflict.');
  if (item.syncState === 'pending') parts.push('Pending sync.');

  return parts.join(' ');
}

export function TaskCard({
  item,
  state = 'default',
  conflicted = false,
  relativeMinutes,
  use24HourTime = false,
  height,
  onPress,
  onToggleComplete,
  onLongPress,
  onStartFocus,
  manipulating = false,
  onMoveEarlier,
  onMoveLater,
  onShorten,
  onLengthen,
}: TaskCardProps) {
  const { color } = useTheme();
  const accent = item.category ? color.category[item.category] : color.accent.primary;
  const isCompleted = state === 'completed' || item.completed;

  const statusLabel = (() => {
    if (isCompleted) return 'Completed';
    if (state === 'active' && relativeMinutes !== undefined) return formatRemaining(relativeMinutes);
    if (state === 'next' && relativeMinutes !== undefined) return formatStartsIn(relativeMinutes);
    if (state === 'overdue' && relativeMinutes !== undefined) return formatOverdueBy(relativeMinutes);
    return formatDuration(item.durationMinutes);
  })();

  const statusTone = (() => {
    if (isCompleted) return color.status.completed;
    if (state === 'overdue') return color.status.overdue;
    if (state === 'active') return color.status.active;
    return color.text.secondary;
  })();
  const hasScheduleActions = Boolean(
    !item.readOnly && (onMoveEarlier || onMoveLater || onShorten || onLengthen),
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={buildTaskAccessibilityLabel(
        item,
        isCompleted ? 'completed' : state,
        relativeMinutes,
        use24HourTime,
        conflicted,
      )}
      accessibilityHint="Double tap to edit. Use actions for scheduling."
      accessibilityActions={
        !hasScheduleActions
          ? undefined
          : [
            { name: 'moveEarlier', label: 'Move 5 minutes earlier' },
            { name: 'moveLater', label: 'Move 5 minutes later' },
            { name: 'shorten', label: 'Shorten by 5 minutes' },
            { name: 'lengthen', label: 'Lengthen by 5 minutes' },
          ]
      }
      onAccessibilityAction={(event) => {
        switch (event.nativeEvent.actionName) {
          case 'moveEarlier':
            onMoveEarlier?.();
            return;
          case 'moveLater':
            onMoveLater?.();
            return;
          case 'shorten':
            onShorten?.();
            return;
          case 'lengthen':
            onLengthen?.();
            return;
          default:
            return;
        }
      }}
      onPress={onPress}
      onLongPress={() => {
        if (!item.readOnly && onLongPress) {
          haptic('dragStart');
          onLongPress();
        }
      }}
    >
      <Material
        variant={state === 'active' ? 'glassStrong' : 'glass'}
        elevation={state === 'active' || manipulating ? 'medium' : 'low'}
        style={[
          styles.card,
          height ? { minHeight: Math.max(MIN_CARD_HEIGHT, height) } : null,
          conflicted ? { borderColor: color.status.conflict, borderWidth: 1.5 } : null,
          manipulating ? styles.manipulating : null,
          isCompleted ? { opacity: 0.72 } : null,
        ]}
      >
        {/* Category accent stays a thin edge, never a saturated fill. */}
        <View style={[styles.accent, { backgroundColor: accent }]} />

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <Text
              role="bodyStrong"
              numberOfLines={2}
              style={isCompleted ? styles.completedTitle : undefined}
            >
              {item.title}
            </Text>

            {item.aiSuggested ? (
              <Icon name="sparkle" size="xs" color={color.accent.ai} label="AI suggested" />
            ) : null}
          </View>

          <View style={styles.metaRow}>
            <Text role="metadata" tone="secondary">
              {formatTimeRange(item.startMinute, item.durationMinutes, use24HourTime)}
            </Text>

            <Text role="metadata" color={statusTone}>
              {statusLabel}
            </Text>

            {item.priority && item.priority !== 'medium' ? (
              // Non-color cue + color, never color alone.
              <Text role="caption" color={color.priority[item.priority]}>
                {priorityMeta[item.priority].marker} {item.priority}
              </Text>
            ) : null}

            {conflicted ? (
              <View style={styles.inlineCue}>
                <Icon name="warning" size="xs" color={color.status.conflict} />
                <Text role="caption" color={color.status.conflict}>
                  Conflict
                </Text>
              </View>
            ) : null}

            {item.syncState === 'pending' ? (
              <Text role="caption" tone="tertiary">
                Pending sync
              </Text>
            ) : null}
          </View>

          {state === 'active' && onStartFocus ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Start focus on this task"
              onPress={onStartFocus}
              style={styles.focusShortcut}
            >
              <Icon name="play" size="xs" color={color.accent.primary} />
              <Text role="caption" color={color.accent.primary}>
                Start Focus
              </Text>
            </Pressable>
          ) : null}
        </View>

        {onToggleComplete && !item.readOnly ? (
          <Pressable
            accessibilityRole="checkbox"
            accessibilityLabel={isCompleted ? 'Mark as not completed' : 'Complete task'}
            accessibilityState={{ checked: isCompleted }}
            hitSlop={8}
            onPress={() => {
              haptic(isCompleted ? 'undo' : 'taskCompleted');
              onToggleComplete();
            }}
            style={[
              styles.checkbox,
              {
                borderColor: isCompleted ? color.accent.success : color.border.strong,
                backgroundColor: isCompleted ? color.accent.success : 'transparent',
              },
            ]}
          >
            {isCompleted ? <Icon name="check" size="xs" color={color.text.onAccent} /> : null}
          </Pressable>
        ) : null}
      </Material>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: MIN_CARD_HEIGHT,
    paddingRight: space.sm,
    gap: space.sm,
  },
  manipulating: {
    transform: [{ scale: 1.015 }],
  },
  accent: {
    width: 4,
    alignSelf: 'stretch',
    marginVertical: space.xs,
    marginLeft: space.xs,
    borderRadius: radius.full,
  },
  body: {
    flex: 1,
    paddingVertical: space.xs + 2,
    gap: 3,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxs,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  inlineCue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  focusShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
    minHeight: 28,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: radius.full,
    borderWidth: 1.6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
