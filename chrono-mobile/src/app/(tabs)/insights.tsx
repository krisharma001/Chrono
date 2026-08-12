/**
 * Insights screen.
 * Spec: docs/13-insights.md
 *
 * Reflective, not judgmental. Every chart answers a question: where did time
 * go, how much got done, when did focus happen, which categories dominated.
 * Charts never rely on color alone — each bar carries a text label.
 */

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/feedback/EmptyState';
import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { SafeAreaPage, useContentBottomInset } from '@/components/layout/SafeAreaPage';
import { Card } from '@/components/primitives/Card';
import { SegmentedControl } from '@/components/primitives/SegmentedControl';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import type { CategoryKey } from '@/design/tokens/colors';
import { buildTimelineDay } from '@/features/timeline/buildTimeline';
import { useNow } from '@/hooks/useNow';
import { useFocusStore } from '@/state/stores/useFocusStore';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore } from '@/state/stores/useTaskStore';
import { useUiStore, type InsightsPeriod } from '@/state/stores/useUiStore';
import { DEFAULT_CATEGORIES } from '@/types/tasks';
import { WEEKDAY_NAMES, addDays, startOfWeek, toDateKey } from '@/utils/dates/dates';
import { formatDuration, formatDurationCompact } from '@/utils/duration/duration';

const PERIOD_OPTIONS: { value: InsightsPeriod; label: string }[] = [
  { value: 'day', label: 'Daily' },
  { value: 'week', label: 'Weekly' },
];

export default function InsightsScreen() {
  const { color } = useTheme();
  const now = useNow();
  const bottomInset = useContentBottomInset();

  const tasks = useTaskStore((state) => state.tasks);
  const history = useFocusStore((state) => state.history);
  const { dayStartHour, dayEndHour, aiEnabled } = useSettingsStore();
  const insightsPeriod = useUiStore((state) => state.insightsPeriod);
  const setInsightsPeriod = useUiStore((state) => state.setInsightsPeriod);

  const window = { startHour: dayStartHour, endHour: dayEndHour };

  /** Date range for the selected period. */
  const dateKeys = useMemo(() => {
    if (insightsPeriod === 'day') return [toDateKey(now)];
    const start = startOfWeek(now);
    return Array.from({ length: 7 }, (_, offset) => toDateKey(addDays(start, offset)));
  }, [insightsPeriod, now]);

  const days = useMemo(
    () => dateKeys.map((key) => ({ key, day: buildTimelineDay(tasks, key, window) })),
    [dateKeys, tasks, window.startHour, window.endHour],
  );

  const plannedMinutes = days.reduce(
    (sum, entry) => sum + entry.day.items.reduce((inner, item) => inner + item.durationMinutes, 0),
    0,
  );
  const completedCount = days.reduce((sum, entry) => sum + entry.day.completed.length, 0);
  const scheduledCount = days.reduce((sum, entry) => sum + entry.day.items.length, 0);
  const totalCount = completedCount + scheduledCount;
  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const focusMinutes = useMemo(() => {
    return Math.round(
      history
        .filter((session) => dateKeys.includes(session.startedAt.slice(0, 10)))
        .reduce((sum, session) => sum + session.focusedSeconds, 0) / 60,
    );
  }, [history, dateKeys]);

  /** Where did time go, by category? */
  const categoryTotals = useMemo(() => {
    const totals = new Map<CategoryKey | 'uncategorized', number>();

    days.forEach(({ day }) => {
      [...day.items, ...day.completed].forEach((item) => {
        const key = item.category ?? 'uncategorized';
        totals.set(key, (totals.get(key) ?? 0) + item.durationMinutes);
      });
    });

    return [...totals.entries()].sort((a, b) => b[1] - a[1]);
  }, [days]);

  const maxCategoryMinutes = categoryTotals[0]?.[1] ?? 0;

  /** Which tasks slipped repeatedly? */
  const slipped = useMemo(
    () =>
      tasks
        .filter((task) => task.status === 'inbox' && task.updatedAt !== task.createdAt)
        .slice(0, 4),
    [tasks],
  );

  const hasData = totalCount > 0 || focusMinutes > 0;

  return (
    <SafeAreaPage>
      <FloatingHeader
        title="Insights"
        subtitle={insightsPeriod === 'day' ? 'Today' : 'This week'}
      />

      <View style={styles.controls}>
        <SegmentedControl
          options={PERIOD_OPTIONS}
          value={insightsPeriod}
          onChange={setInsightsPeriod}
          accessibilityLabel="Insights period"
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        {!hasData ? (
          <EmptyState
            icon="insights"
            title="Not enough data yet."
            message="Plan and complete a few tasks, then Chrono can show where your time goes."
          />
        ) : (
          <>
            {/* Overview metrics */}
            <View style={styles.block}>
              <Card>
                <Text role="metadata" tone="secondary">
                  Overview
                </Text>
                <View style={styles.metrics}>
                  <View style={styles.metric}>
                    <Text role="title">{formatDurationCompact(plannedMinutes)}</Text>
                    <Text role="caption" tone="tertiary">
                      Planned
                    </Text>
                  </View>
                  <View style={styles.metric}>
                    <Text role="title" color={color.status.completed}>
                      {completedCount}
                    </Text>
                    <Text role="caption" tone="tertiary">
                      Completed
                    </Text>
                  </View>
                  <View style={styles.metric}>
                    <Text role="title">{completionRate}%</Text>
                    <Text role="caption" tone="tertiary">
                      Completion
                    </Text>
                  </View>
                  <View style={styles.metric}>
                    <Text role="title" color={color.accent.primary}>
                      {formatDurationCompact(focusMinutes)}
                    </Text>
                    <Text role="caption" tone="tertiary">
                      Focused
                    </Text>
                  </View>
                </View>
              </Card>
            </View>

            {/* Where did time go? */}
            {categoryTotals.length > 0 ? (
              <View style={styles.block}>
                <Card>
                  <Text role="metadata" tone="secondary">
                    Where did your time go?
                  </Text>
                  <View style={styles.stack}>
                    {categoryTotals.map(([key, minutes]) => {
                      const name =
                        key === 'uncategorized'
                          ? 'Uncategorized'
                          : (DEFAULT_CATEGORIES.find((entry) => entry.key === key)?.name ?? key);
                      const tint =
                        key === 'uncategorized' ? color.text.tertiary : color.category[key];

                      return (
                        <View
                          key={key}
                          accessibilityRole="text"
                          accessibilityLabel={`${name}, ${formatDuration(minutes)}`}
                          style={styles.barRow}
                        >
                          <Text role="caption" tone="secondary" style={styles.barLabel} numberOfLines={1}>
                            {name}
                          </Text>
                          <View style={[styles.barTrack, { backgroundColor: color.surface.quiet }]}>
                            <View
                              style={[
                                styles.barFill,
                                {
                                  backgroundColor: tint,
                                  width: `${
                                    maxCategoryMinutes === 0
                                      ? 0
                                      : (minutes / maxCategoryMinutes) * 100
                                  }%`,
                                },
                              ]}
                            />
                          </View>
                          <Text role="caption" tone="tertiary" style={styles.barValue}>
                            {formatDurationCompact(minutes)}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </Card>
              </View>
            ) : null}

            {/* Weekly completion pattern */}
            {insightsPeriod === 'week' ? (
              <View style={styles.block}>
                <Card>
                  <Text role="metadata" tone="secondary">
                    Completion by day
                  </Text>
                  <View style={styles.stack}>
                    {days.map(({ key, day }, index) => (
                      <View
                        key={key}
                        accessibilityRole="text"
                        accessibilityLabel={`${WEEKDAY_NAMES[index]}. ${day.completed.length} completed, ${day.items.length} remaining.`}
                        style={styles.barRow}
                      >
                        <Text role="caption" tone="secondary" style={styles.barLabel}>
                          {WEEKDAY_NAMES[index]?.slice(0, 3)}
                        </Text>
                        <View style={[styles.barTrack, { backgroundColor: color.surface.quiet }]}>
                          <View
                            style={[
                              styles.barFill,
                              {
                                backgroundColor: color.accent.success,
                                width: `${Math.min(100, day.completed.length * 20)}%`,
                              },
                            ]}
                          />
                        </View>
                        <Text role="caption" tone="tertiary" style={styles.barValue}>
                          {day.completed.length}
                        </Text>
                      </View>
                    ))}
                  </View>
                </Card>
              </View>
            ) : null}

            {/* Observations, phrased as options rather than verdicts */}
            {aiEnabled ? (
              <View style={styles.block}>
                <Card variant="ai">
                  <Text role="metadata" color={color.accent.ai}>
                    Observations
                  </Text>
                  <Text role="body">
                    {focusMinutes === 0
                      ? 'No focus sessions recorded yet. Starting one short session can make estimates more accurate.'
                      : `You focused for ${formatDuration(focusMinutes)} across ${
                          insightsPeriod === 'day' ? 'today' : 'this week'
                        }.`}
                  </Text>
                  {slipped.length > 0 ? (
                    <Text role="body" tone="secondary">
                      {slipped.length} {slipped.length === 1 ? 'task has' : 'tasks have'} moved back
                      to the Inbox. Scheduling them into a specific window usually helps.
                    </Text>
                  ) : null}
                </Card>
              </View>
            ) : null}

            {slipped.length > 0 ? (
              <View style={styles.block}>
                <Text role="metadata" tone="secondary">
                  Unscheduled work
                </Text>
                <View style={styles.stack}>
                  {slipped.map((task) => (
                    <Card key={task.id} variant="quiet">
                      <Text role="body">{task.title}</Text>
                      <Text role="caption" tone="tertiary">
                        In Inbox
                      </Text>
                    </Card>
                  ))}
                </View>
              </View>
            ) : null}
          </>
        )}
      </ScrollView>
    </SafeAreaPage>
  );
}

const styles = StyleSheet.create({
  controls: {
    marginHorizontal: space.md,
    marginTop: space.sm,
  },
  content: {
    paddingTop: space.md,
    gap: space.md,
  },
  block: {
    marginHorizontal: space.md,
    gap: space.xs,
  },
  stack: {
    gap: space.xs,
    marginTop: space.xs,
  },
  metrics: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: space.xs,
  },
  metric: {
    width: '50%',
    paddingVertical: space.xs,
    gap: 2,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  barLabel: {
    width: 84,
  },
  barTrack: {
    flex: 1,
    height: 8,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  barFill: {
    height: 8,
    borderRadius: radius.full,
  },
  barValue: {
    width: 44,
    textAlign: 'right',
  },
});
