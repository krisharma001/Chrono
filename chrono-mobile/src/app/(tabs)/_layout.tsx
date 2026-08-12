/**
 * Tabs layout (AppShell).
 * Spec: docs/05-navigation.md, docs/21-component-library.md ("AppShell")
 *
 * Hosts the five persistent destinations, the floating navigation, the FAB and
 * the global sheet host. Tab screens stay mounted so scroll position and state
 * survive quick returns.
 */

import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { BottomNavigation } from '@/components/layout/BottomNavigation';
import { QuickAddSheet } from '@/features/tasks/components/QuickAddSheet';
import { TaskEditorSheet } from '@/features/tasks/components/TaskEditorSheet';
import { useFocusStore } from '@/state/stores/useFocusStore';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore } from '@/state/stores/useTaskStore';
import { useUiStore } from '@/state/stores/useUiStore';
import { formatMinuteOfDay, minutesSinceMidnight, relativeDayLabel } from '@/utils/dates/dates';

export default function TabsLayout() {
  const use24HourTime = useSettingsStore((state) => state.use24HourTime);

  const quickAddVisible = useUiStore((state) => state.quickAddVisible);
  const quickAddStartAt = useUiStore((state) => state.quickAddStartAt);
  const closeQuickAdd = useUiStore((state) => state.closeQuickAdd);
  const openQuickAdd = useUiStore((state) => state.openQuickAdd);
  const editingTaskId = useUiStore((state) => state.editingTaskId);
  const closeTaskEditor = useUiStore((state) => state.closeTaskEditor);
  const showToast = useUiStore((state) => state.showToast);

  const tasks = useTaskStore((state) => state.tasks);
  const createTask = useTaskStore((state) => state.createTask);
  const updateTask = useTaskStore((state) => state.updateTask);
  const deleteTask = useTaskStore((state) => state.deleteTask);
  const undo = useTaskStore((state) => state.undo);

  const startFocus = useFocusStore((state) => state.start);

  const editingTask = tasks.find((task) => task.id === editingTaskId) ?? null;

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={() => <BottomNavigation onCreatePress={() => openQuickAdd()} />}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="index" options={{ title: 'Today' }} />
        <Tabs.Screen name="calendar" options={{ title: 'Calendar' }} />
        <Tabs.Screen name="focus" options={{ title: 'Focus' }} />
        <Tabs.Screen name="insights" options={{ title: 'Insights' }} />
        <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
      </Tabs>

      <QuickAddSheet
        visible={quickAddVisible}
        initialStartAt={quickAddStartAt}
        use24HourTime={use24HourTime}
        onClose={closeQuickAdd}
        onCreate={(draft) => {
          const task = createTask(draft);
          const message = task.startAt
            ? `Added to ${relativeDayLabel(new Date(task.startAt), new Date())}, ${formatMinuteOfDay(
                minutesSinceMidnight(new Date(task.startAt)),
                use24HourTime,
              )}.`
            : 'Added to Inbox.';

          showToast({
            message,
            tone: 'success',
            actionLabel: 'Undo',
            action: () => deleteTask(task.id),
          });
        }}
      />

      <TaskEditorSheet
        visible={editingTask !== null}
        task={editingTask}
        use24HourTime={use24HourTime}
        onClose={closeTaskEditor}
        onSave={(taskId, patch) => {
          updateTask(taskId, patch);
          showToast({ message: 'Task updated.', tone: 'success' });
        }}
        onDelete={(taskId) => {
          deleteTask(taskId);
          showToast({
            message: 'Task deleted.',
            tone: 'destructive',
            actionLabel: 'Undo',
            action: undo,
          });
        }}
        onStartFocus={(task) => {
          startFocus({
            taskId: task.id,
            taskTitle: task.title,
            mode: 'timer',
            plannedMinutes: task.durationMinutes ?? 25,
          });
        }}
      />
    </View>
  );
}
