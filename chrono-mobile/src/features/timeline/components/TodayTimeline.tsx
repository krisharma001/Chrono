/**
 * TodayTimeline composition.
 * Spec: docs/09-today-screen.md ("Timeline"), docs/21-component-library.md
 *
 * Vertical time canvas: hour gutter, hour rows, positioned item cards, free
 * time regions and the current time indicator. Cards are absolutely positioned
 * by time so duration is visible as height.
 */

import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import type { TimelineDay, TimelineItem, TimelineZoom } from '@/types/timeline';
import { HOUR_HEIGHT, MIN_CARD_HEIGHT } from '@/types/timeline';
import { formatHourLabel, minutesSinceMidnight, toDateKey } from '@/utils/dates/dates';
import { currentItem, isConflicted, nextItem, type PlanningWindow } from '../buildTimeline';
import type { TimelineProposal } from '../timelineManipulation';
import { CurrentTimeIndicator } from './CurrentTimeIndicator';
import { FreeTimeBlockView } from './FreeTimeBlockView';
import { ManipulableTimelineItem } from './ManipulableTimelineItem';
import { TaskCard, type TaskCardState } from './TaskCard';

const GUTTER_WIDTH = 58;

export type TodayTimelineProps = {
  day: TimelineDay;
  now: Date;
  window: PlanningWindow;
  zoom: TimelineZoom;
  use24HourTime: boolean;
  onItemPress: (item: TimelineItem) => void;
  onToggleComplete: (item: TimelineItem) => void;
  onFreeSlotPress: (startMinute: number) => void;
  onStartFocus: (item: TimelineItem) => void;
  onScheduleChange: (item: TimelineItem, proposal: TimelineProposal) => void;
  onInteractionChange?: (active: boolean) => void;
};

export function timelineCanvasHeight(window: PlanningWindow, zoom: TimelineZoom): number {
  return (window.endHour - window.startHour) * HOUR_HEIGHT[zoom];
}

/** Y offset for a minute of day inside the canvas. */
export function minuteToOffset(
  minute: number,
  window: PlanningWindow,
  zoom: TimelineZoom,
): number {
  return ((minute - window.startHour * 60) / 60) * HOUR_HEIGHT[zoom];
}

export function TodayTimeline({
  day,
  now,
  window,
  zoom,
  use24HourTime,
  onItemPress,
  onToggleComplete,
  onFreeSlotPress,
  onStartFocus,
  onScheduleChange,
  onInteractionChange,
}: TodayTimelineProps) {
  const { color } = useTheme();
  const hourHeight = HOUR_HEIGHT[zoom];
  const canvasHeight = timelineCanvasHeight(window, zoom);
  const isToday = toDateKey(now) === day.dateKey;
  const nowMinute = minutesSinceMidnight(now);
  const [preview, setPreview] = useState<{
    itemId: string;
    conflictingIds: string[];
  } | null>(null);

  const active = currentItem(day, now);
  const upcoming = nextItem(day, now);

  const hours = Array.from(
    { length: window.endHour - window.startHour + 1 },
    (_, index) => window.startHour + index,
  );

  const stateFor = (item: TimelineItem): TaskCardState => {
    if (item.completed) return 'completed';
    if (!isToday) return 'default';
    if (active?.id === item.id) return 'active';
    if (upcoming?.id === item.id) return 'next';
    if (item.startMinute + item.durationMinutes <= nowMinute) return 'overdue';
    return 'default';
  };

  const relativeFor = (item: TimelineItem, state: TaskCardState): number | undefined => {
    if (!isToday) return undefined;
    if (state === 'active') return item.startMinute + item.durationMinutes - nowMinute;
    if (state === 'next') return item.startMinute - nowMinute;
    if (state === 'overdue') return nowMinute - (item.startMinute + item.durationMinutes);
    return undefined;
  };

  return (
    <View style={[styles.canvas, { height: canvasHeight }]}>
      {/* Hour rows */}
      {hours.map((hour) => {
        const top = minuteToOffset(hour * 60, window, zoom);
        return (
          <View key={hour} style={[styles.hourRow, { top }]} pointerEvents="box-none">
            <View style={[styles.gutter, { width: GUTTER_WIDTH }]}>
              <Text role="caption" tone="tertiary">
                {formatHourLabel(hour, use24HourTime)}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add task at ${formatHourLabel(hour, use24HourTime)}`}
              onPress={() => onFreeSlotPress(hour * 60)}
              style={[styles.hourLine, { borderTopColor: color.border.subtle, height: hourHeight }]}
            />
          </View>
        );
      })}

      {/* Free time regions sit behind cards */}
      {day.freeBlocks.map((block) => (
        <View
          key={block.id}
          style={[
            styles.positioned,
            {
              top: minuteToOffset(block.startMinute, window, zoom) + 2,
              left: GUTTER_WIDTH + space.xs,
            },
          ]}
        >
          <FreeTimeBlockView
            block={block}
            use24HourTime={use24HourTime}
            height={(block.durationMinutes / 60) * hourHeight - 4}
            onPress={onFreeSlotPress}
          />
        </View>
      ))}

      {/* Scheduled items */}
      {day.items.map((item) => {
        const state = stateFor(item);
        const height = Math.max(MIN_CARD_HEIGHT, (item.durationMinutes / 60) * hourHeight - 4);

        return item.readOnly ? (
          <View
            key={item.id}
            style={[
              styles.positioned,
              {
                top: minuteToOffset(item.startMinute, window, zoom) + 2,
                left: GUTTER_WIDTH + space.xs,
              },
            ]}
          >
            <TaskCard
              item={item}
              state={state}
              conflicted={isConflicted(day, item.id)}
              relativeMinutes={relativeFor(item, state)}
              use24HourTime={use24HourTime}
              height={height}
              onPress={() => onItemPress(item)}
              onToggleComplete={() => onToggleComplete(item)}
              onStartFocus={() => onStartFocus(item)}
            />
          </View>
        ) : (
          <ManipulableTimelineItem
            key={item.id}
            item={item}
            items={day.items}
            state={state}
            conflicted={
              isConflicted(day, item.id) || Boolean(preview?.conflictingIds.includes(item.id))
            }
            relativeMinutes={relativeFor(item, state)}
            use24HourTime={use24HourTime}
            height={height}
            top={minuteToOffset(item.startMinute, window, zoom) + 2}
            left={GUTTER_WIDTH + space.xs}
            zoom={zoom}
            window={window}
            onPress={() => onItemPress(item)}
            onToggleComplete={() => onToggleComplete(item)}
            onStartFocus={() => onStartFocus(item)}
            onPreviewChange={(conflictingIds) =>
              setPreview(conflictingIds ? { itemId: item.id, conflictingIds } : null)
            }
            onInteractionChange={(active) => onInteractionChange?.(active)}
            onCommit={onScheduleChange}
          />
        );
      })}

      {isToday && nowMinute >= window.startHour * 60 && nowMinute <= window.endHour * 60 ? (
        <CurrentTimeIndicator
          minute={nowMinute}
          top={minuteToOffset(nowMinute, window, zoom)}
          gutterWidth={GUTTER_WIDTH}
          use24HourTime={use24HourTime}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    position: 'relative',
    marginHorizontal: space.md,
  },
  hourRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
  },
  gutter: {
    alignItems: 'flex-end',
    paddingRight: space.xs,
    // Nudge label up so it aligns with the hour line.
    marginTop: -7,
  },
  hourLine: {
    flex: 1,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  positioned: {
    position: 'absolute',
    right: 0,
  },
});
