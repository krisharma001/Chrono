/**
 * Today screen.
 * Spec: docs/09-today-screen.md
 *
 * Structure: floating header → summary card → needs-attention region →
 * timeline → completed section. Opens scrolled to a useful position rather
 * than midnight.
 */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/feedback/EmptyState';
import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { SafeAreaPage, useContentBottomInset } from '@/components/layout/SafeAreaPage';
import { Card } from '@/components/primitives/Card';
import { Chip } from '@/components/primitives/Chip';
import { IconButton } from '@/components/primitives/IconButton';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import {
  DEFAULT_PLANNING_WINDOW,
  buildTimelineDay,
  currentItem,
  defaultScrollMinute,
  overdueItems,
} from '@/features/timeline/buildTimeline';
import { TaskCard } from '@/features/timeline/components/TaskCard';
import { TodayTimeline, minuteToOffset } from '@/features/timeline/components/TodayTimeline';
import { DaySummaryCard } from '@/features/today/components/DaySummaryCard';
import { useNow } from '@/hooks/useNow';
import { useFocusStore } from '@/state/stores/useFocusStore';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore } from '@/state/stores/useTaskStore';
import { useUiStore } from '@/state/stores/useUiStore';
import type { TimelineItem } from '@/types/timeline';
import {
  dateAtMinute,
  formatFullDate,
  fromDateKey,
  greetingForDate,
  minutesSinceMidnight,
  relativeDayLabel,
  toDateKey,
} from '@/utils/dates/dates';

export default function TodayScreen() {
  const { color } = useTheme();
  const now = useNow();
  const bottomInset = useContentBottomInset();
  const scrollRef = useRef<ScrollView>(null);
  const scrollY = useRef(new Animated.Value(0)).current;
  const [didAutoScroll, setDidAutoScroll] = useState(false);
  const [timelineInteractionActive, setTimelineInteractionActive] = useState(false);

  const tasks = useTaskStore((state) => state.tasks);
  const completeTask = useTaskStore((state) => state.completeTask);
  const reopenTask = useTaskStore((state) => state.reopenTask);
  const rescheduleTask = useTaskStore((state) => state.rescheduleTask);
  const undo = useTaskStore((state) => state.undo);

  const {
    use24HourTime,
    timelineZoom,
    aiEnabled,
    dayStartHour,
    dayEndHour,
    displayName,
  } = useSettingsStore();

  const selectedDateKey = useUiStore((state) => state.selectedDateKey);
  const goToToday = useUiStore((state) => state.goToToday);
  const showCompleted = useUiStore((state) => state.showCompleted);
  const toggleShowCompleted = useUiStore((state) => state.toggleShowCompleted);
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);
  const openTaskEditor = useUiStore((state) => state.openTaskEditor);
  const showToast = useUiStore((state) => state.showToast);

  const startFocus = useFocusStore((state) => state.start);

  const window = useMemo(
    () => ({
      startHour: dayStartHour ?? DEFAULT_PLANNING_WINDOW.startHour,
      endHour: dayEndHour ?? DEFAULT_PLANNING_WINDOW.endHour,
    }),
    [dayStartHour, dayEndHour],
  );

  const day = useMemo(
    () => buildTimelineDay(tasks, selectedDateKey, window),
    [tasks, selectedDateKey, window],
  );

  const selectedDate = fromDateKey(selectedDateKey);
  const isToday = toDateKey(now) === selectedDateKey;
  const overdue = useMemo(() => overdueItems(day, now), [day, now]);
  const active = currentItem(day, now);
  const isEmpty = day.items.length === 0 && day.completed.length === 0;

  // Open at a useful position (docs: "Default Launch Position").
  useEffect(() => {
    if (didAutoScroll || isEmpty) return;
    const minute = defaultScrollMinute(day, now, window);
    const offset = minuteToOffset(minute, window, timelineZoom);
    const timer = setTimeout(() => {
      scrollRef.current?.scrollTo({ y: Math.max(0, offset), animated: false });
      setDidAutoScroll(true);
    }, 60);
    return () => clearTimeout(timer);
  }, [day, now, window, timelineZoom, didAutoScroll, isEmpty]);

  const handleToggleComplete = (item: TimelineItem) => {
    if (item.completed) {
      reopenTask(item.id);
      showToast({ message: 'Task reopened.', actionLabel: 'Undo', action: undo });
      return;
    }
    completeTask(item.id);
    showToast({
      message: 'Task completed.',
      tone: 'success',
      actionLabel: 'Undo',
      action: undo,
    });
  };

  const handleStartFocus = (item: TimelineItem) => {
    startFocus({
      taskId: item.id,
      taskTitle: item.title,
      mode: 'timer',
      plannedMinutes: item.durationMinutes,
    });
  };

  const headerProgress = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <SafeAreaPage>
      <FloatingHeader
        title={isToday ? greetingForDate(now) : relativeDayLabel(selectedDate, now)}
        subtitle={formatFullDate(selectedDate)}
        compactTitle={formatFullDate(selectedDate)}
        progress={headerProgress}
        trailing={
          <>
            {!isToday ? (
              <Chip label="Today" icon="today" onPress={goToToday} />
            ) : null}
            <IconButton name="search" label="Search" variant="quiet" iconSize="md" />
            <IconButton name="user" label="Account" variant="quiet" iconSize="md" />
          </>
        }
      />

      <Animated.ScrollView
        ref={scrollRef as never}
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}
        scrollEnabled={!timelineInteractionActive}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
          useNativeDriver: true,
        })}
      >
        {displayName && isToday ? (
          <Text role="metadata" tone="tertiary" style={styles.gutterText}>
            {`Welcome back, ${displayName}.`}
          </Text>
        ) : null}

        <View style={styles.block}>
          <DaySummaryCard
            day={day}
            aiEnabled={aiEnabled}
            use24HourTime={use24HourTime}
            overdueCount={overdue.length}
            onPlanDay={() =>
              showToast({
                message: 'AI planning arrives in a later milestone. Plan manually for now.',
                tone: 'warning',
              })
            }
            onAddTask={() => openQuickAdd()}
          />
        </View>

        {/* Needs Attention (docs/09-today-screen.md "Overdue Region") */}
        {overdue.length > 0 ? (
          <View style={styles.block}>
            <View style={styles.sectionHeader}>
              <Text role="heading">Needs Attention</Text>
              <Text role="metadata" tone="secondary">
                {overdue.length}
              </Text>
            </View>

            <View style={styles.stack}>
              {overdue.map((item) => (
                <TaskCard
                  key={`overdue-${item.id}`}
                  item={item}
                  state="overdue"
                  relativeMinutes={
                    minutesSinceMidnight(now) - (item.startMinute + item.durationMinutes)
                  }
                  use24HourTime={use24HourTime}
                  onPress={() => openTaskEditor(item.id)}
                  onToggleComplete={() => handleToggleComplete(item)}
                />
              ))}
            </View>
          </View>
        ) : null}

        {/* Active task gets a prominent "now" card above the timeline. */}
        {active ? (
          <View style={styles.block}>
            <Text role="metadata" tone="secondary" style={styles.gutterText}>
              Happening now
            </Text>
            <TaskCard
              item={active}
              state="active"
              relativeMinutes={active.startMinute + active.durationMinutes - minutesSinceMidnight(now)}
              use24HourTime={use24HourTime}
              onPress={() => openTaskEditor(active.id)}
              onToggleComplete={() => handleToggleComplete(active)}
              onStartFocus={() => handleStartFocus(active)}
            />
          </View>
        ) : null}

        {isEmpty ? (
          <EmptyState
            icon="today"
            title="Nothing planned today."
            message="Add a task or let Chrono help build a realistic plan."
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
            onToggleComplete={handleToggleComplete}
            onFreeSlotPress={(startMinute) =>
              openQuickAdd(dateAtMinute(selectedDate, startMinute).toISOString())
            }
            onStartFocus={handleStartFocus}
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
        )}

        {/* Completed Today */}
        {day.completed.length > 0 ? (
          <View style={styles.block}>
            <Card
              variant="quiet"
              onPress={toggleShowCompleted}
              accessibilityLabel={`Completed today, ${day.completed.length} items`}
              accessibilityHint={showCompleted ? 'Collapse section' : 'Expand section'}
            >
              <View style={styles.sectionHeader}>
                <Text role="heading">Completed Today</Text>
                <Text role="metadata" color={color.status.completed}>
                  {day.completed.length}
                </Text>
              </View>
            </Card>

            {showCompleted ? (
              <View style={styles.stack}>
                {day.completed.map((item) => (
                  <TaskCard
                    key={`done-${item.id}`}
                    item={item}
                    state="completed"
                    use24HourTime={use24HourTime}
                    onPress={() => openTaskEditor(item.id)}
                    onToggleComplete={() => handleToggleComplete(item)}
                  />
                ))}
              </View>
            ) : null}
          </View>
        ) : null}
      </Animated.ScrollView>
    </SafeAreaPage>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: space.sm,
    gap: space.md,
  },
  block: {
    marginHorizontal: space.md,
    gap: space.xs,
  },
  stack: {
    gap: space.xs,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gutterText: {
    marginHorizontal: space.md,
  },
});
