/**
 * Task Editor sheet.
 * Spec: docs/10-task-system.md ("Task Editor"), docs/21-component-library.md
 *
 * Compact by default, expandable for advanced fields. Title is the only
 * required field. Autosave-on-save with a visible save status. Deletion is
 * reversible through the undo toast.
 */

import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/primitives/Button';
import { Chip } from '@/components/primitives/Chip';
import { Sheet } from '@/components/primitives/Sheet';
import { TextField } from '@/components/primitives/TextField';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { priorityMeta, space } from '@/design/tokens';
import type { CategoryKey } from '@/design/tokens/colors';
import {
  DEFAULT_CATEGORIES,
  DURATION_PRESETS,
  type Priority,
  type Task,
} from '@/types/tasks';
import {
  addDays,
  dateAtMinute,
  minutesSinceMidnight,
  relativeDayLabel,
  snapMinutes,
  startOfDay,
} from '@/utils/dates/dates';
import { formatDuration } from '@/utils/duration/duration';
import { formatMinuteOfDay } from '@/utils/dates/dates';

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'critical'];
const TIME_STEP_MINUTES = 15;

export type TaskEditorSheetProps = {
  visible: boolean;
  task: Task | null;
  onClose: () => void;
  onSave: (taskId: string, patch: Partial<Task>) => void;
  onDelete: (taskId: string) => void;
  onStartFocus?: (task: Task) => void;
  use24HourTime?: boolean;
  now?: Date;
};

export function TaskEditorSheet({
  visible,
  task,
  onClose,
  onSave,
  onDelete,
  onStartFocus,
  use24HourTime = false,
  now = new Date(),
}: TaskEditorSheetProps) {
  const { color } = useTheme();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<CategoryKey | null>(null);
  const [startAt, setStartAt] = useState<string | null>(null);
  const [durationMinutes, setDurationMinutes] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  // Reload draft whenever a different task opens.
  useEffect(() => {
    if (!task) return;
    setTitle(task.title);
    setNotes(task.notes ?? '');
    setPriority(task.priority);
    setCategory(task.category);
    setStartAt(task.startAt);
    setDurationMinutes(task.durationMinutes);
    setExpanded(false);
  }, [task]);

  const dirty = useMemo(() => {
    if (!task) return false;
    return (
      title !== task.title ||
      notes !== (task.notes ?? '') ||
      priority !== task.priority ||
      category !== task.category ||
      startAt !== task.startAt ||
      durationMinutes !== task.durationMinutes
    );
  }, [task, title, notes, priority, category, startAt, durationMinutes]);

  if (!task) return null;

  const startDate = startAt ? new Date(startAt) : null;

  const shiftTime = (deltaMinutes: number) => {
    const base = startDate ?? dateAtMinute(startOfDay(now), 9 * 60);
    const minute = snapMinutes(minutesSinceMidnight(base) + deltaMinutes, TIME_STEP_MINUTES);
    setStartAt(dateAtMinute(base, Math.max(0, Math.min(23 * 60 + 45, minute))).toISOString());
  };

  const shiftDay = (deltaDays: number) => {
    const base = startDate ?? dateAtMinute(startOfDay(now), 9 * 60);
    setStartAt(addDays(base, deltaDays).toISOString());
  };

  const save = () => {
    onSave(task.id, {
      title: title.trim() || task.title,
      notes: notes.trim() ? notes.trim() : undefined,
      priority,
      category,
      startAt,
      durationMinutes,
      status: startAt ? (task.status === 'completed' ? 'completed' : 'scheduled') : 'inbox',
    });
    onClose();
  };

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title="Edit Task"
      statusText={dirty ? 'Unsaved changes' : 'Saved'}
      footer={
        <View style={styles.footer}>
          <Button label="Save" fullWidth onPress={save} />
          <View style={styles.footerRow}>
            {onStartFocus ? (
              <Button
                label="Start Focus"
                variant="tertiary"
                icon="play"
                onPress={() => {
                  onStartFocus(task);
                  onClose();
                }}
              />
            ) : null}
            <Button
              label="Delete"
              variant="tertiary"
              icon="trash"
              onPress={() => {
                onDelete(task.id);
                onClose();
              }}
            />
          </View>
        </View>
      }
    >
      <TextField
        label="Title"
        placeholder="What needs to be done?"
        value={title}
        onChangeText={setTitle}
        emphasis="title"
        multiline
      />

      {/* ---- Schedule ---- */}
      <View style={styles.section}>
        <Text role="metadata" tone="secondary">
          Schedule
        </Text>

        {startDate ? (
          <View style={styles.scheduleRow}>
            <Text role="body">
              {relativeDayLabel(startDate, now)} · {formatMinuteOfDay(minutesSinceMidnight(startDate), use24HourTime)}
            </Text>
          </View>
        ) : (
          <Text role="body" tone="secondary">
            In Inbox — no scheduled time
          </Text>
        )}

        <View style={styles.chips}>
          <Chip
            label="Today"
            onPress={() => setStartAt(dateAtMinute(startOfDay(now), 9 * 60).toISOString())}
          />
          <Chip
            label="Tomorrow"
            onPress={() =>
              setStartAt(dateAtMinute(addDays(startOfDay(now), 1), 9 * 60).toISOString())
            }
          />
          {startDate ? (
            <>
              <Chip label="−1 day" icon="chevronLeft" onPress={() => shiftDay(-1)} />
              <Chip label="+1 day" icon="chevronRight" onPress={() => shiftDay(1)} />
              <Chip label={`−${TIME_STEP_MINUTES}m`} onPress={() => shiftTime(-TIME_STEP_MINUTES)} />
              <Chip label={`+${TIME_STEP_MINUTES}m`} onPress={() => shiftTime(TIME_STEP_MINUTES)} />
              <Chip label="Move to Inbox" icon="inbox" onPress={() => setStartAt(null)} />
            </>
          ) : null}
        </View>
      </View>

      {/* ---- Duration ---- */}
      <View style={styles.section}>
        <Text role="metadata" tone="secondary">
          Duration
        </Text>
        <View style={styles.chips}>
          {DURATION_PRESETS.map((preset) => (
            <Chip
              key={preset}
              label={formatDuration(preset)}
              selected={durationMinutes === preset}
              onPress={() => setDurationMinutes(preset)}
            />
          ))}
        </View>
      </View>

      {/* ---- Priority ---- */}
      <View style={styles.section}>
        <Text role="metadata" tone="secondary">
          Priority
        </Text>
        <View style={styles.chips}>
          {PRIORITIES.map((level) => (
            <Chip
              key={level}
              label={`${priorityMeta[level].marker} ${level}`}
              selected={priority === level}
              onPress={() => setPriority(level)}
            />
          ))}
        </View>
      </View>

      {/* ---- Category ---- */}
      <View style={styles.section}>
        <Text role="metadata" tone="secondary">
          Category
        </Text>
        <View style={styles.chips}>
          {DEFAULT_CATEGORIES.map((entry) => (
            <Chip
              key={entry.key}
              label={entry.name}
              accentColor={color.category[entry.key]}
              selected={category === entry.key}
              onPress={() => setCategory(category === entry.key ? null : entry.key)}
            />
          ))}
        </View>
      </View>

      {expanded ? (
        <View style={styles.section}>
          <TextField
            label="Notes"
            placeholder="Anything that helps you execute"
            value={notes}
            onChangeText={setNotes}
            multiline
            style={styles.notes}
          />

          {task.subtasks.length > 0 ? (
            <View style={styles.section}>
              <Text role="metadata" tone="secondary">
                Subtasks
              </Text>
              {task.subtasks.map((subtask) => (
                <View key={subtask.id} style={styles.subtaskRow}>
                  <Icon
                    name={subtask.completed ? 'check' : 'clock'}
                    size="xs"
                    color={subtask.completed ? color.accent.success : color.text.tertiary}
                  />
                  <Text role="body" tone={subtask.completed ? 'tertiary' : 'primary'}>
                    {subtask.title}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      ) : (
        <Button
          label="More options"
          variant="quiet"
          iconTrailing="chevronDown"
          onPress={() => setExpanded(true)}
        />
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: space.xs,
  },
  scheduleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  notes: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  subtaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    minHeight: 32,
  },
  footer: {
    gap: space.xs,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
