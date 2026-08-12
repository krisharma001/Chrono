/**
 * Timeline derivation.
 * Spec: docs/09-today-screen.md, docs/24-state-management.md ("Derived State")
 *
 * Pure functions: tasks in, timeline out. Derived state is never persisted.
 */

import type { FreeTimeBlock, TimelineConflict, TimelineDay, TimelineItem } from '@/types/timeline';
import type { Task } from '@/types/tasks';
import { fromDateKey, minutesSinceMidnight, rangesOverlap, toDateKey } from '@/utils/dates/dates';

/** Free gaps shorter than this are visual noise, not usable capacity. */
export const MIN_FREE_BLOCK_MINUTES = 15;

/** Default planning window when wake/sleep preferences are unknown. */
export const DEFAULT_DAY_START_HOUR = 6;
export const DEFAULT_DAY_END_HOUR = 23;

export type PlanningWindow = {
  startHour: number;
  endHour: number;
};

export const DEFAULT_PLANNING_WINDOW: PlanningWindow = {
  startHour: DEFAULT_DAY_START_HOUR,
  endHour: DEFAULT_DAY_END_HOUR,
};

export function taskToTimelineItem(task: Task): TimelineItem | null {
  if (!task.startAt) return null;

  const start = new Date(task.startAt);
  return {
    id: task.id,
    kind: 'task',
    title: task.title,
    startMinute: minutesSinceMidnight(start),
    durationMinutes: task.durationMinutes ?? 30,
    category: task.category,
    priority: task.priority,
    completed: task.status === 'completed',
    readOnly: false,
    aiSuggested: task.aiSuggested,
    syncState: task.syncState,
    task,
  };
}

export function sortItems(items: TimelineItem[]): TimelineItem[] {
  return [...items].sort((a, b) => {
    if (a.startMinute !== b.startMinute) return a.startMinute - b.startMinute;
    return a.durationMinutes - b.durationMinutes;
  });
}

/**
 * Conflicts are pairwise overlaps between non-completed items.
 * Free time blocks are computed inside the planning window only.
 */
export function findConflicts(items: TimelineItem[]): TimelineConflict[] {
  const conflicts: TimelineConflict[] = [];
  const active = items.filter((item) => !item.completed);

  for (let i = 0; i < active.length; i += 1) {
    for (let j = i + 1; j < active.length; j += 1) {
      const a = active[i]!;
      const b = active[j]!;
      if (rangesOverlap(a.startMinute, a.durationMinutes, b.startMinute, b.durationMinutes)) {
        conflicts.push({ itemId: a.id, conflictingItemId: b.id });
        conflicts.push({ itemId: b.id, conflictingItemId: a.id });
      }
    }
  }

  return conflicts;
}

export function findFreeBlocks(
  items: TimelineItem[],
  window: PlanningWindow = DEFAULT_PLANNING_WINDOW,
): FreeTimeBlock[] {
  const windowStart = window.startHour * 60;
  const windowEnd = window.endHour * 60;
  const blocks: FreeTimeBlock[] = [];

  const busy = sortItems(items.filter((item) => !item.completed)).map((item) => ({
    start: Math.max(item.startMinute, windowStart),
    end: Math.min(item.startMinute + item.durationMinutes, windowEnd),
  }));

  // Merge overlapping busy ranges so gaps are computed once.
  const merged: { start: number; end: number }[] = [];
  busy.forEach((range) => {
    if (range.end <= range.start) return;
    const last = merged[merged.length - 1];
    if (last && range.start <= last.end) {
      last.end = Math.max(last.end, range.end);
      return;
    }
    merged.push({ ...range });
  });

  let cursor = windowStart;
  merged.forEach((range) => {
    const gap = range.start - cursor;
    if (gap >= MIN_FREE_BLOCK_MINUTES) {
      blocks.push({ id: `free-${cursor}`, startMinute: cursor, durationMinutes: gap });
    }
    cursor = Math.max(cursor, range.end);
  });

  const tailGap = windowEnd - cursor;
  if (tailGap >= MIN_FREE_BLOCK_MINUTES) {
    blocks.push({ id: `free-${cursor}`, startMinute: cursor, durationMinutes: tailGap });
  }

  return blocks;
}

export function buildTimelineDay(
  tasks: Task[],
  dateKey: string,
  window: PlanningWindow = DEFAULT_PLANNING_WINDOW,
): TimelineDay {
  const scheduled = tasks
    .filter((task) => task.status !== 'deleted' && task.startAt)
    .filter((task) => toDateKey(new Date(task.startAt as string)) === dateKey)
    .map(taskToTimelineItem)
    .filter((item): item is TimelineItem => item !== null);

  const active = sortItems(scheduled.filter((item) => !item.completed));
  const completed = sortItems(scheduled.filter((item) => item.completed));

  return {
    dateKey,
    items: active,
    freeBlocks: findFreeBlocks(active, window),
    conflicts: findConflicts(active),
    completed,
  };
}

export function isConflicted(day: TimelineDay, itemId: string): boolean {
  return day.conflicts.some((conflict) => conflict.itemId === itemId);
}

/** Item currently in progress at `now`, if the day being viewed is today. */
export function currentItem(day: TimelineDay, now: Date): TimelineItem | null {
  if (toDateKey(now) !== day.dateKey) return null;
  const minute = minutesSinceMidnight(now);
  return (
    day.items.find(
      (item) => minute >= item.startMinute && minute < item.startMinute + item.durationMinutes,
    ) ?? null
  );
}

export function nextItem(day: TimelineDay, now: Date): TimelineItem | null {
  const isToday = toDateKey(now) === day.dateKey;
  const minute = isToday ? minutesSinceMidnight(now) : -1;
  return day.items.find((item) => item.startMinute > minute) ?? null;
}

/** Scheduled-but-unfinished items whose window already passed. */
export function overdueItems(day: TimelineDay, now: Date): TimelineItem[] {
  if (toDateKey(now) !== day.dateKey) return [];
  const minute = minutesSinceMidnight(now);
  return day.items.filter((item) => item.startMinute + item.durationMinutes <= minute);
}

export function totalScheduledMinutes(day: TimelineDay): number {
  return day.items.reduce((sum, item) => sum + item.durationMinutes, 0);
}

export function totalFreeMinutes(day: TimelineDay): number {
  return day.freeBlocks.reduce((sum, block) => sum + block.durationMinutes, 0);
}

/**
 * Busiest contiguous window, used by the Today summary card
 * ("Your busiest window is 2-5 PM").
 */
export function busiestWindow(day: TimelineDay): { startMinute: number; endMinute: number } | null {
  if (day.items.length === 0) return null;

  const sorted = sortItems(day.items);
  const runs: { startMinute: number; endMinute: number; busyMinutes: number }[] = [];
  let runStart = sorted[0]!.startMinute;
  let runEnd = sorted[0]!.startMinute + sorted[0]!.durationMinutes;
  let runBusy = sorted[0]!.durationMinutes;

  for (let i = 1; i < sorted.length; i += 1) {
    const item = sorted[i]!;
    const itemEnd = item.startMinute + item.durationMinutes;
    // Items within 30 minutes of each other count as the same busy region.
    if (item.startMinute - runEnd <= 30) {
      runEnd = Math.max(runEnd, itemEnd);
      runBusy += item.durationMinutes;
    } else {
      runs.push({ startMinute: runStart, endMinute: runEnd, busyMinutes: runBusy });
      runStart = item.startMinute;
      runEnd = itemEnd;
      runBusy = item.durationMinutes;
    }
  }
  runs.push({ startMinute: runStart, endMinute: runEnd, busyMinutes: runBusy });

  const best = runs.reduce((winner, run) => (run.busyMinutes > winner.busyMinutes ? run : winner));
  return { startMinute: best.startMinute, endMinute: best.endMinute };

}

/**
 * Default scroll target when Today opens.
 * Spec: docs/09-today-screen.md ("Default Launch Position").
 */
export function defaultScrollMinute(
  day: TimelineDay,
  now: Date,
  window: PlanningWindow = DEFAULT_PLANNING_WINDOW,
): number {
  const active = currentItem(day, now);
  if (active) return Math.max(window.startHour * 60, active.startMinute - 60);

  const upcoming = nextItem(day, now);
  if (upcoming) return Math.max(window.startHour * 60, upcoming.startMinute - 60);

  if (toDateKey(now) === day.dateKey) {
    return Math.max(window.startHour * 60, minutesSinceMidnight(now) - 60);
  }

  const first = sortItems(day.items)[0];
  if (first) return Math.max(window.startHour * 60, first.startMinute - 60);

  return window.startHour * 60;
}

export function dayDate(day: TimelineDay): Date {
  return fromDateKey(day.dateKey);
}
