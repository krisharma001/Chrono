/**
 * Quick Add sheet.
 * Spec: docs/10-task-system.md ("Quick Add"), docs/09-today-screen.md
 *
 * Fastest capture path: type natural language, see a live parse preview, and
 * answer at most one follow-up question when something is ambiguous.
 */

import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/primitives/Button';
import { Chip } from '@/components/primitives/Chip';
import { Sheet } from '@/components/primitives/Sheet';
import { TextField } from '@/components/primitives/TextField';
import { haptic } from '@/design/haptics/haptics';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import { DEFAULT_CATEGORIES, type TaskDraft } from '@/types/tasks';
import { addDays, dateAtMinute, formatMinuteOfDay, relativeDayLabel, startOfDay } from '@/utils/dates/dates';
import { formatDuration } from '@/utils/duration/duration';
import { ambiguityPrompt, parseQuickAdd } from '../quickAddParser';

export type QuickAddSheetProps = {
  visible: boolean;
  onClose: () => void;
  onCreate: (draft: TaskDraft) => void;
  /** Prefilled time when opened from a free time block. */
  initialStartAt?: string | null;
  use24HourTime?: boolean;
  now?: Date;
};

/** Answers for the "when?" follow-up (docs/10-task-system.md). */
const DAY_PART_MINUTES = { Morning: 9 * 60, Afternoon: 14 * 60, Evening: 19 * 60 } as const;

export function QuickAddSheet({
  visible,
  onClose,
  onCreate,
  initialStartAt = null,
  use24HourTime = false,
  now = new Date(),
}: QuickAddSheetProps) {
  const { color } = useTheme();
  const [input, setInput] = useState('');
  const [resolvedStartAt, setResolvedStartAt] = useState<string | null>(initialStartAt);

  const parsed = useMemo(() => parseQuickAdd(input, now), [input, now]);
  const startAt = resolvedStartAt ?? parsed.startAt ?? initialStartAt;
  const prompt = startAt ? null : ambiguityPrompt(parsed);

  const reset = () => {
    setInput('');
    setResolvedStartAt(initialStartAt);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const submit = (options?: { toInbox?: boolean }) => {
    const title = parsed.title.trim();
    if (!title) return;

    haptic('taskCreated');
    onCreate({
      title,
      startAt: options?.toInbox ? null : startAt,
      durationMinutes: parsed.durationMinutes,
      priority: parsed.priority ?? undefined,
      category: parsed.category,
      repeat: parsed.repeat,
    });
    reset();
    onClose();
  };

  const previewLine = (() => {
    if (!startAt) return 'Will be added to Inbox';
    const date = new Date(startAt);
    const time = formatMinuteOfDay(date.getHours() * 60 + date.getMinutes(), use24HourTime);
    const duration = parsed.durationMinutes ? ` · ${formatDuration(parsed.durationMinutes)}` : '';
    return `${relativeDayLabel(date, now)}, ${time}${duration}`;
  })();

  const categoryName = parsed.category
    ? DEFAULT_CATEGORIES.find((entry) => entry.key === parsed.category)?.name
    : undefined;

  return (
    <Sheet
      visible={visible}
      onClose={handleClose}
      title="Quick Add"
      scrollable={false}
      footer={
        <View style={styles.footer}>
          <Button
            label="Add"
            fullWidth
            disabled={parsed.title.trim().length === 0}
            onPress={() => submit()}
          />
          {!startAt ? (
            <Button
              label="Add to Inbox"
              variant="tertiary"
              onPress={() => submit({ toInbox: true })}
              disabled={parsed.title.trim().length === 0}
            />
          ) : null}
        </View>
      }
    >
      <TextField
        placeholder="What do you need to do?"
        value={input}
        onChangeText={(next) => {
          setInput(next);
          setResolvedStartAt(null);
        }}
        autoFocus
        returnKeyType="done"
        onSubmitEditing={() => submit()}
        emphasis="title"
        multiline
      />

      {input.trim().length > 0 ? (
        <View style={styles.preview}>
          <Text role="bodyStrong" numberOfLines={2}>
            {parsed.title}
          </Text>

          <Text role="metadata" tone="secondary">
            {previewLine}
          </Text>

          <View style={styles.chips}>
            {categoryName ? (
              <Chip
                label={categoryName}
                accentColor={parsed.category ? color.category[parsed.category] : undefined}
              />
            ) : null}
            {parsed.priority ? <Chip label={parsed.priority} icon="flag" /> : null}
            {parsed.repeat.kind !== 'none' ? <Chip label={parsed.repeat.kind} icon="undo" /> : null}
          </View>

          {prompt ? (
            <View style={styles.promptBlock}>
              <Text role="metadata">{prompt}</Text>
              <View style={styles.chips}>
                {parsed.missing.includes('date') ? (
                  <>
                    <Chip
                      label="Today"
                      onPress={() =>
                        setResolvedStartAt(
                          dateAtMinute(startOfDay(now), DAY_PART_MINUTES.Evening).toISOString(),
                        )
                      }
                    />
                    <Chip
                      label="Tomorrow"
                      onPress={() =>
                        setResolvedStartAt(
                          dateAtMinute(
                            addDays(startOfDay(now), 1),
                            DAY_PART_MINUTES.Morning,
                          ).toISOString(),
                        )
                      }
                    />
                  </>
                ) : (
                  (Object.keys(DAY_PART_MINUTES) as (keyof typeof DAY_PART_MINUTES)[]).map(
                    (part) => (
                      <Chip
                        key={part}
                        label={part}
                        onPress={() => {
                          const base = parsed.startAt ? new Date(parsed.startAt) : startOfDay(now);
                          setResolvedStartAt(
                            dateAtMinute(base, DAY_PART_MINUTES[part]).toISOString(),
                          );
                        }}
                      />
                    ),
                  )
                )}
              </View>
            </View>
          ) : null}
        </View>
      ) : (
        <Text role="metadata" tone="tertiary">
          Try “Gym tomorrow at 7” or “Study finance tonight for 90 min”.
        </Text>
      )}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  preview: {
    gap: space.xxs,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  promptBlock: {
    marginTop: space.xs,
    gap: space.xs,
  },
  footer: {
    gap: space.xs,
  },
});
