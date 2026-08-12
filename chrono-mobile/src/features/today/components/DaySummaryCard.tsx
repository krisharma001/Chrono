/**
 * Day summary card (AI Summary Card).
 * Spec: docs/09-today-screen.md ("AI Summary Card"), docs/15-ai-assistant.md
 *
 * Deterministic summary today; the AI variant layers on top in Phase 5. When AI
 * is disabled the AI identity is hidden and the same schedule summary is shown.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import type { TimelineDay } from '@/types/timeline';
import { formatMinuteOfDay } from '@/utils/dates/dates';
import { formatDuration } from '@/utils/duration/duration';
import { busiestWindow, totalFreeMinutes, totalScheduledMinutes } from '@/features/timeline/buildTimeline';

export type DaySummaryCardProps = {
  day: TimelineDay;
  aiEnabled: boolean;
  use24HourTime: boolean;
  overdueCount: number;
  onPlanDay: () => void;
  onAddTask: () => void;
};

/**
 * Deterministic schedule summary. Mirrors the doc examples:
 * "You have 6 tasks and 2 events today. Your busiest window is 2-5 PM."
 */
export function buildScheduleSummary(
  day: TimelineDay,
  use24HourTime: boolean,
): string {
  const taskCount = day.items.filter((item) => item.kind === 'task').length;
  const eventCount = day.items.filter((item) => item.kind === 'event').length;

  if (taskCount === 0 && eventCount === 0 && day.completed.length === 0) {
    return 'Nothing planned yet.';
  }

  const sentences: string[] = [];
  const parts: string[] = [];
  if (taskCount > 0) parts.push(`${taskCount} ${taskCount === 1 ? 'task' : 'tasks'}`);
  if (eventCount > 0) parts.push(`${eventCount} ${eventCount === 1 ? 'event' : 'events'}`);
  if (parts.length > 0) sentences.push(`You have ${parts.join(' and ')} today.`);

  const busiest = busiestWindow(day);
  if (busiest && day.items.length > 1) {
    sentences.push(
      `Your busiest window is ${formatMinuteOfDay(busiest.startMinute, use24HourTime)} to ${formatMinuteOfDay(
        busiest.endMinute,
        use24HourTime,
      )}.`,
    );
  }

  const free = totalFreeMinutes(day);
  if (free > 0) sentences.push(`${formatDuration(free)} free.`);

  return sentences.join(' ');
}

export function DaySummaryCard({
  day,
  aiEnabled,
  use24HourTime,
  overdueCount,
  onPlanDay,
  onAddTask,
}: DaySummaryCardProps) {
  const { color } = useTheme();
  const summary = buildScheduleSummary(day, use24HourTime);
  const isEmpty = day.items.length === 0 && day.completed.length === 0;
  const scheduled = totalScheduledMinutes(day);

  return (
    <Card variant={aiEnabled ? 'ai' : 'glass'} style={styles.card}>
      <View style={styles.headerRow}>
        {aiEnabled ? (
          <>
            <Icon name="sparkle" size="sm" color={color.accent.ai} />
            <Text role="metadata" color={color.accent.ai}>
              Today at a glance
            </Text>
          </>
        ) : (
          <Text role="metadata" tone="secondary">
            Today at a glance
          </Text>
        )}
      </View>

      <Text role="body">{summary}</Text>

      {!isEmpty ? (
        <View style={styles.statsRow}>
          <Text role="caption" tone="tertiary">
            {formatDuration(scheduled)} planned
          </Text>
          {day.completed.length > 0 ? (
            <Text role="caption" color={color.status.completed}>
              {day.completed.length} completed
            </Text>
          ) : null}
          {overdueCount > 0 ? (
            <Text role="caption" color={color.status.overdue}>
              {overdueCount} needs attention
            </Text>
          ) : null}
          {day.conflicts.length > 0 ? (
            <Text role="caption" color={color.status.conflict}>
              Conflict detected
            </Text>
          ) : null}
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          label={isEmpty ? 'Plan My Day' : 'Replan Remaining Day'}
          size="sm"
          variant={aiEnabled ? 'primary' : 'secondary'}
          onPress={onPlanDay}
        />
        <Button label="Add Task" size="sm" variant="tertiary" onPress={onAddTask} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space.xs,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxs,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    marginTop: space.xxs,
  },
});
