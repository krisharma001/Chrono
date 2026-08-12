/**
 * Focus screen.
 * Spec: docs/12-focus-mode.md, docs/05-navigation.md
 *
 * Two states:
 * - Idle: choose a task or a timer mode.
 * - Active: quiet, immersive timer with pause / end / complete controls.
 *
 * Interface complexity is reduced during a session: the header recedes and the
 * timer becomes the center of attention.
 */

import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/feedback/EmptyState';
import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { SafeAreaPage, useContentBottomInset } from '@/components/layout/SafeAreaPage';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { Chip } from '@/components/primitives/Chip';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import { haptic } from '@/design/haptics/haptics';
import { buildTimelineDay, currentItem, nextItem } from '@/features/timeline/buildTimeline';
import { useNow } from '@/hooks/useNow';
import {
  elapsedSeconds,
  progressRatio,
  remainingSeconds,
  sessionsOnDate,
  useFocusStore,
} from '@/state/stores/useFocusStore';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore, selectInbox } from '@/state/stores/useTaskStore';
import { useUiStore } from '@/state/stores/useUiStore';
import { FOCUS_DURATION_PRESETS, type FocusMode } from '@/types/focus';
import { toDateKey } from '@/utils/dates/dates';
import { formatDuration, formatTimer } from '@/utils/duration/duration';

const MODES: { value: FocusMode; label: string }[] = [
  { value: 'timer', label: 'Timer' },
  { value: 'pomodoro', label: 'Pomodoro' },
  { value: 'stopwatch', label: 'Stopwatch' },
  { value: 'flow', label: 'Flow' },
];

export default function FocusScreen() {
  const { color } = useTheme();
  // Focus needs second-level precision.
  const now = useNow(1000);
  const bottomInset = useContentBottomInset();

  const active = useFocusStore((state) => state.active);
  const history = useFocusStore((state) => state.history);
  const start = useFocusStore((state) => state.start);
  const pause = useFocusStore((state) => state.pause);
  const resume = useFocusStore((state) => state.resume);
  const end = useFocusStore((state) => state.end);

  const tasks = useTaskStore((state) => state.tasks);
  const completeTask = useTaskStore((state) => state.completeTask);
  const showToast = useUiStore((state) => state.showToast);
  const { dayStartHour, dayEndHour } = useSettingsStore();


  const todayKey = toDateKey(now);
  const day = useMemo(
    () => buildTimelineDay(tasks, todayKey, { startHour: dayStartHour, endHour: dayEndHour }),
    [tasks, todayKey, dayStartHour, dayEndHour],
  );

  const suggestedTask = currentItem(day, now) ?? nextItem(day, now);
  const inbox = useMemo(() => selectInbox(tasks).slice(0, 5), [tasks]);
  const todaySessions = useMemo(() => sessionsOnDate(history, todayKey), [history, todayKey]);
  const todayFocusMinutes = Math.round(
    todaySessions.reduce((sum, session) => sum + session.focusedSeconds, 0) / 60,
  );

  // ---------------- Active session ----------------
  if (active) {
    const elapsed = elapsedSeconds(active, now);
    const remaining = remainingSeconds(active, now);
    const ratio = progressRatio(active, now);
    const isBreak = active.phase === 'break';
    const display = remaining !== null ? remaining : elapsed;

    const finish = (completedTask: boolean) => {
      const session = end({ completedTask });
      haptic('focusComplete');

      if (completedTask && active.taskId) {
        completeTask(active.taskId);
      }

      showToast({
        message: session
          ? `Focus session saved. ${formatDuration(Math.round(session.focusedSeconds / 60))} focused.`
          : 'Focus session ended.',
        tone: 'success',
      });
    };

    return (
      <SafeAreaPage background="focus">
        <ScrollView
          contentContainerStyle={[styles.focusContent, { paddingBottom: bottomInset }]}
          showsVerticalScrollIndicator={false}
        >
          <Text role="metadata" tone="tertiary" align="center">
            {isBreak ? 'Break' : active.taskTitle ? 'Focusing on' : 'Focus session'}
          </Text>

          {active.taskTitle && !isBreak ? (
            <Text role="title" align="center">
              {active.taskTitle}
            </Text>
          ) : null}

          <Text
            role="timer"
            align="center"
            accessibilityLabel={`${formatTimer(display)} ${remaining !== null ? 'remaining' : 'elapsed'}`}
          >
            {formatTimer(display)}
          </Text>

          {active.plannedMinutes ? (
            <View style={[styles.progressTrack, { backgroundColor: color.surface.quiet }]}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: color.accent.primary, width: `${ratio * 100}%` },
                ]}
              />
            </View>
          ) : null}

          <Text role="metadata" tone="secondary" align="center">
            {active.phase === 'paused'
              ? 'Paused'
              : `${MODES.find((mode) => mode.value === active.mode)?.label} · ${
                  active.plannedMinutes ? formatDuration(active.plannedMinutes) : 'Open ended'
                }`}
          </Text>

          <View style={styles.focusControls}>
            {active.phase === 'paused' ? (
              <Button
                label="Resume"
                icon="play"
                onPress={() => {
                  haptic('focusStart');
                  resume();
                }}
              />
            ) : (
              <Button
                label="Pause"
                icon="pause"
                variant="secondary"
                onPress={() => {
                  haptic('focusPause');
                  pause();
                }}
              />
            )}

            <Button label="End Session" icon="stop" variant="quiet" onPress={() => finish(false)} />
          </View>

          {active.taskId ? (
            <Button
              label="Complete Task"
              icon="check"
              variant="tertiary"
              onPress={() => finish(true)}
            />
          ) : null}

          {active.interruptions > 0 ? (
            <Text role="caption" tone="tertiary" align="center">
              {active.interruptions} {active.interruptions === 1 ? 'pause' : 'pauses'} this session
            </Text>
          ) : null}
        </ScrollView>
      </SafeAreaPage>
    );
  }

  // ---------------- Idle ----------------
  return (
    <SafeAreaPage>
      <FloatingHeader
        title="Focus"
        subtitle={
          todayFocusMinutes > 0
            ? `${formatDuration(todayFocusMinutes)} focused today`
            : 'Choose a task to begin focusing.'
        }
      />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        {suggestedTask ? (
          <View style={styles.block}>
            <Text role="metadata" tone="secondary">
              Suggested
            </Text>
            <Card>
              <Text role="bodyStrong">{suggestedTask.title}</Text>
              <Text role="metadata" tone="secondary">
                {formatDuration(suggestedTask.durationMinutes)} planned
              </Text>
              <View style={styles.row}>
                <Button
                  label="Start Focus"
                  icon="play"
                  size="sm"
                  onPress={() => {
                    haptic('focusStart');
                    start({
                      taskId: suggestedTask.id,
                      taskTitle: suggestedTask.title,
                      mode: 'timer',
                      plannedMinutes: suggestedTask.durationMinutes,
                    });
                  }}
                />
              </View>
            </Card>
          </View>
        ) : null}

        <View style={styles.block}>
          <Text role="metadata" tone="secondary">
            Custom timer
          </Text>
          <View style={styles.chips}>
            {FOCUS_DURATION_PRESETS.map((minutes) => (
              <Chip
                key={minutes}
                label={formatDuration(minutes)}
                onPress={() => {
                  haptic('focusStart');
                  start({ mode: 'timer', plannedMinutes: minutes });
                }}
              />
            ))}
          </View>
        </View>

        <View style={styles.block}>
          <Text role="metadata" tone="secondary">
            Modes
          </Text>
          <View style={styles.chips}>
            {MODES.map((mode) => (
              <Chip
                key={mode.value}
                label={mode.label}
                icon="focus"
                onPress={() => {
                  haptic('focusStart');
                  start({ mode: mode.value });
                }}
              />
            ))}
          </View>
        </View>

        {inbox.length > 0 ? (
          <View style={styles.block}>
            <Text role="metadata" tone="secondary">
              From Inbox
            </Text>
            <View style={styles.stack}>
              {inbox.map((task) => (
                <Card
                  key={task.id}
                  onPress={() => {
                    haptic('focusStart');
                    start({
                      taskId: task.id,
                      taskTitle: task.title,
                      mode: 'timer',
                      plannedMinutes: task.durationMinutes ?? 25,
                    });
                  }}
                  accessibilityLabel={`Start focus on ${task.title}`}
                >
                  <Text role="body">{task.title}</Text>
                  <Text role="caption" tone="tertiary">
                    {task.durationMinutes ? formatDuration(task.durationMinutes) : 'No duration set'}
                  </Text>
                </Card>
              ))}
            </View>
          </View>
        ) : null}

        {todaySessions.length > 0 ? (
          <View style={styles.block}>
            <Text role="metadata" tone="secondary">
              Today’s sessions
            </Text>
            <View style={styles.stack}>
              {todaySessions.map((session) => (
                <Card key={session.id} variant="quiet">
                  <Text role="body">{session.taskTitle ?? 'Focus session'}</Text>
                  <Text role="caption" tone="tertiary">
                    {formatDuration(Math.round(session.focusedSeconds / 60))} ·{' '}
                    {session.completedTask ? 'Task completed' : 'Saved'}
                  </Text>
                </Card>
              ))}
            </View>
          </View>
        ) : null}

        {!suggestedTask && inbox.length === 0 && todaySessions.length === 0 ? (
          <EmptyState
            icon="focus"
            title="Choose a task to begin focusing."
            message="Start a custom timer, or add tasks to your day first."
          />
        ) : null}
      </ScrollView>
    </SafeAreaPage>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: space.md,
    gap: space.lg,
  },
  focusContent: {
    paddingTop: space.xxl,
    paddingHorizontal: space.lg,
    gap: space.md,
    alignItems: 'stretch',
  },
  block: {
    marginHorizontal: space.md,
    gap: space.xs,
  },
  stack: {
    gap: space.xs,
  },
  row: {
    flexDirection: 'row',
    marginTop: space.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  progressTrack: {
    height: 6,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: 6,
    borderRadius: radius.full,
  },
  focusControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: space.sm,
    marginTop: space.sm,
  },
});
