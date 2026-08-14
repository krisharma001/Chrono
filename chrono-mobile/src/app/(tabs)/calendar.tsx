/**
 * Calendar screen.
 * Spec: docs/11-calendar.md, docs/05-navigation.md
 *
 * Milestone 8/9 scope: Agenda, Day, Week and Month summary views over the same
 * timeline model, with date navigation that preserves temporal context.
 */

import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/feedback/EmptyState';
import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { SafeAreaPage, useContentBottomInset } from '@/components/layout/SafeAreaPage';
import { Card } from '@/components/primitives/Card';
import { Chip } from '@/components/primitives/Chip';
import { IconButton } from '@/components/primitives/IconButton';
import { SegmentedControl } from '@/components/primitives/SegmentedControl';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import { DEFAULT_PLANNING_WINDOW, buildTimelineDay } from '@/features/timeline/buildTimeline';
import { TaskCard } from '@/features/timeline/components/TaskCard';
import { TodayTimeline } from '@/features/timeline/components/TodayTimeline';
import { useNow } from '@/hooks/useNow';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore } from '@/state/stores/useTaskStore';
import { useUiStore, type CalendarViewMode } from '@/state/stores/useUiStore';
import {
  MONTH_NAMES,
  WEEKDAY_NAMES,
  addDays,
  dateAtMinute,
  daysInMonth,
  formatFullDate,
  fromDateKey,
  isSameDay,
  relativeDayLabel,
  startOfWeek,
  toDateKey,
} from '@/utils/dates/dates';
import { formatDurationCompact } from '@/utils/duration/duration';

const VIEW_OPTIONS: { value: CalendarViewMode; label: string }[] = [
  { value: 'agenda', label: 'Agenda' },
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

export default function CalendarScreen() {
  const { color } = useTheme();
  const now = useNow();
  const bottomInset = useContentBottomInset();
  const [timelineInteractionActive, setTimelineInteractionActive] = useState(false);

  const tasks = useTaskStore((state) => state.tasks);
  const completeTask = useTaskStore((state) => state.completeTask);
  const rescheduleTask = useTaskStore((state) => state.rescheduleTask);
  const undo = useTaskStore((state) => state.undo);

  const { use24HourTime, timelineZoom, dayStartHour, dayEndHour } = useSettingsStore();

  const selectedDateKey = useUiStore((state) => state.selectedDateKey);
  const setSelectedDateKey = useUiStore((state) => state.setSelectedDateKey);
  const goToToday = useUiStore((state) => state.goToToday);
  const calendarView = useUiStore((state) => state.calendarView);
  const setCalendarView = useUiStore((state) => state.setCalendarView);
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);
  const openTaskEditor = useUiStore((state) => state.openTaskEditor);
  const showToast = useUiStore((state) => state.showToast);

  const window = useMemo(
    () => ({
      startHour: dayStartHour ?? DEFAULT_PLANNING_WINDOW.startHour,
      endHour: dayEndHour ?? DEFAULT_PLANNING_WINDOW.endHour,
    }),
    [dayStartHour, dayEndHour],
  );

  const selectedDate = fromDateKey(selectedDateKey);
  const day = useMemo(
    () => buildTimelineDay(tasks, selectedDateKey, window),
    [tasks, selectedDateKey, window],
  );

  const shiftDate = (delta: number) => {
    const step = calendarView === 'week' ? 7 : calendarView === 'month' ? 30 : 1;
    setSelectedDateKey(toDateKey(addDays(selectedDate, delta * step)));
  };

  const handleComplete = (taskId: string) => {
    completeTask(taskId);
    showToast({ message: 'Task completed.', tone: 'success', actionLabel: 'Undo', action: undo });
  };

  // ---- Agenda: upcoming 14 days grouped by date ----
  const agendaDays = useMemo(() => {
    return Array.from({ length: 14 }, (_, offset) => {
      const date = addDays(selectedDate, offset);
      return { date, day: buildTimelineDay(tasks, toDateKey(date), window) };
    }).filter((entry) => entry.day.items.length > 0 || entry.day.completed.length > 0);
  }, [tasks, selectedDate, window]);

  // ---- Week: 7 day columns with load bars ----
  const weekDays = useMemo(() => {
    const start = startOfWeek(selectedDate);
    return Array.from({ length: 7 }, (_, offset) => {
      const date = addDays(start, offset);
      return { date, day: buildTimelineDay(tasks, toDateKey(date), window) };
    });
  }, [tasks, selectedDate, window]);

  // ---- Month: dots + counts, no per-task detail ----
  const monthCells = useMemo(() => {
    const first = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1);
    const leading = first.getDay();
    const total = daysInMonth(selectedDate);

    const cells: ({ date: Date; count: number; completed: number } | null)[] = Array.from(
      { length: leading },
      () => null,
    );

    for (let dayNumber = 1; dayNumber <= total; dayNumber += 1) {
      const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), dayNumber);
      const built = buildTimelineDay(tasks, toDateKey(date), window);
      cells.push({ date, count: built.items.length, completed: built.completed.length });
    }

    return cells;
  }, [tasks, selectedDate, window]);

  const periodLabel = (() => {
    if (calendarView === 'month') {
      return `${MONTH_NAMES[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    }
    if (calendarView === 'week') {
      const start = startOfWeek(selectedDate);
      const end = addDays(start, 6);
      return `${MONTH_NAMES[start.getMonth()]?.slice(0, 3)} ${start.getDate()} – ${MONTH_NAMES[
        end.getMonth()
      ]?.slice(0, 3)} ${end.getDate()}`;
    }
    return formatFullDate(selectedDate);
  })();

  return (
    <SafeAreaPage>
      <FloatingHeader
        title="Calendar"
        subtitle={periodLabel}
        trailing={
          <>
            <IconButton name="chevronLeft" label="Previous period" variant="quiet" iconSize="md" onPress={() => shiftDate(-1)} />
            <IconButton name="chevronRight" label="Next period" variant="quiet" iconSize="md" onPress={() => shiftDate(1)} />
            {toDateKey(now) !== selectedDateKey ? (
              <Chip label="Today" icon="today" onPress={goToToday} />
            ) : null}
          </>
        }
      />

      <View style={styles.controls}>
        <SegmentedControl
          options={VIEW_OPTIONS}
          value={calendarView}
          onChange={setCalendarView}
          accessibilityLabel="Calendar view"
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!timelineInteractionActive}
      >
        {calendarView === 'day' ? (
          day.items.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="Nothing scheduled."
              message={relativeDayLabel(selectedDate, now)}
              primaryAction={{ label: 'Add Task', onPress: () => openQuickAdd() }}
            />
          ) : (
            <TodayTimeline
              day={day}
              now={now}
              window={window}
              zoom={timelineZoom}
              use24HourTime={use24HourTime}
              onItemPress={(item) => openTaskEditor(item.id)}
              onToggleComplete={(item) => handleComplete(item.id)}
              onFreeSlotPress={(startMinute) =>
                openQuickAdd(dateAtMinute(selectedDate, startMinute).toISOString())
              }
              onStartFocus={() => undefined}
              onInteractionChange={setTimelineInteractionActive}
              onScheduleChange={(item, proposal) => {
                rescheduleTask(
                  item.id,
                  dateAtMinute(selectedDate, proposal.startMinute).toISOString(),
                  proposal.durationMinutes,
                );
                showToast({
                  message:
                    proposal.conflictingItemIds.length > 0
                      ? 'Schedule updated with a conflict.'
                      : 'Schedule updated.',
                  tone: proposal.conflictingItemIds.length > 0 ? 'warning' : undefined,
                  actionLabel: 'Undo',
                  action: undo,
                });
              }}
            />
          )
        ) : null}

        {calendarView === 'agenda' ? (
          agendaDays.length === 0 ? (
            <EmptyState
              icon="calendar"
              title="No items match these filters."
              primaryAction={{ label: 'Add Task', onPress: () => openQuickAdd() }}
            />
          ) : (
            agendaDays.map(({ date, day: agendaDay }) => (
              <View key={toDateKey(date)} style={styles.block}>
                <Text role="heading">{relativeDayLabel(date, now)}</Text>
                <Text role="metadata" tone="secondary">
                  {formatFullDate(date)}
                </Text>
                <View style={styles.stack}>
                  {agendaDay.items.map((item) => (
                    <TaskCard
                      key={item.id}
                      item={item}
                      use24HourTime={use24HourTime}
                      onPress={() => openTaskEditor(item.id)}
                      onToggleComplete={() => handleComplete(item.id)}
                    />
                  ))}
                </View>
              </View>
            ))
          )
        ) : null}

        {calendarView === 'week' ? (
          <View style={styles.block}>
            {weekDays.map(({ date, day: weekDay }) => {
              const load = weekDay.items.reduce((sum, item) => sum + item.durationMinutes, 0);
              const selected = isSameDay(date, selectedDate);

              return (
                <Pressable
                  key={toDateKey(date)}
                  accessibilityRole="button"
                  accessibilityLabel={`${formatFullDate(date)}. ${weekDay.items.length} scheduled items. ${weekDay.completed.length} completed.`}
                  accessibilityState={{ selected }}
                  onPress={() => {
                    setSelectedDateKey(toDateKey(date));
                    setCalendarView('day');
                  }}
                >
                  <Card variant={selected ? 'glassStrong' : 'glass'} style={styles.weekRow}>
                    <View style={styles.weekLabel}>
                      <Text role="metadata" tone="secondary">
                        {WEEKDAY_NAMES[date.getDay()]?.slice(0, 3)}
                      </Text>
                      <Text role="heading">{date.getDate()}</Text>
                    </View>

                    <View style={styles.weekBody}>
                      <View style={[styles.loadTrack, { backgroundColor: color.surface.quiet }]}>
                        <View
                          style={[
                            styles.loadFill,
                            {
                              backgroundColor:
                                load > 8 * 60 ? color.accent.warning : color.accent.primary,
                              width: `${Math.min(100, (load / (10 * 60)) * 100)}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text role="caption" tone="tertiary">
                        {weekDay.items.length === 0
                          ? 'Open day'
                          : `${weekDay.items.length} items · ${formatDurationCompact(load)}`}
                      </Text>
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {calendarView === 'month' ? (
          <View style={styles.block}>
            <View style={styles.monthHeader}>
              {WEEKDAY_NAMES.map((name) => (
                <Text key={name} role="caption" tone="tertiary" align="center" style={styles.monthCell}>
                  {name.slice(0, 1)}
                </Text>
              ))}
            </View>

            <View style={styles.monthGrid}>
              {monthCells.map((cell, index) =>
                cell === null ? (
                  <View key={`pad-${index}`} style={styles.monthCell} />
                ) : (
                  <Pressable
                    key={toDateKey(cell.date)}
                    accessibilityRole="button"
                    accessibilityLabel={`${formatFullDate(cell.date)}. ${cell.count} scheduled items. ${cell.completed} completed.`}
                    onPress={() => {
                      setSelectedDateKey(toDateKey(cell.date));
                      setCalendarView('day');
                    }}
                    style={[styles.monthCell, styles.monthDay]}
                  >
                    <Text
                      role="metadata"
                      tone={isSameDay(cell.date, now) ? 'primary' : 'secondary'}
                      color={isSameDay(cell.date, now) ? color.accent.primary : undefined}
                    >
                      {cell.date.getDate()}
                    </Text>
                    {cell.count > 0 ? (
                      <View
                        style={[
                          styles.monthDot,
                          {
                            backgroundColor:
                              cell.count > 6 ? color.accent.warning : color.accent.primary,
                          },
                        ]}
                      />
                    ) : (
                      <View style={styles.monthDotPlaceholder} />
                    )}
                  </Pressable>
                ),
              )}
            </View>
          </View>
        ) : null}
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
  },
  weekRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  weekLabel: {
    width: 44,
    alignItems: 'center',
  },
  weekBody: {
    flex: 1,
    gap: space.xxs,
  },
  loadTrack: {
    height: 6,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  loadFill: {
    height: 6,
    borderRadius: radius.full,
  },
  monthHeader: {
    flexDirection: 'row',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  monthCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
  },
  monthDay: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  monthDot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
  },
  monthDotPlaceholder: {
    width: 6,
    height: 6,
  },
});
