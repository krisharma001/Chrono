/**
 * Pure schedule manipulation helpers.
 * Spec: docs/09-today-screen.md ("Drag And Drop Behavior")
 */

import type { TimelineItem } from '@/types/timeline';
import { SNAP_MINUTES } from '@/types/timeline';
import { rangesOverlap, snapMinutes } from '@/utils/dates/dates';
import type { PlanningWindow } from './buildTimeline';

export const MIN_TASK_DURATION_MINUTES = 5;

export type TimelineManipulationMode = 'move' | 'resize';

export type TimelineProposal = {
  startMinute: number;
  durationMinutes: number;
  conflictingItemIds: string[];
};

export function pixelDeltaToMinutes(
  pixelDelta: number,
  hourHeight: number,
  snapInterval = SNAP_MINUTES,
): number {
  if (hourHeight <= 0) return 0;
  return snapMinutes((pixelDelta / hourHeight) * 60, snapInterval);
}

export function conflictingItemIds(
  itemId: string,
  startMinute: number,
  durationMinutes: number,
  items: TimelineItem[],
): string[] {
  return items
    .filter((candidate) => candidate.id !== itemId && !candidate.completed)
    .filter((candidate) =>
      rangesOverlap(
        startMinute,
        durationMinutes,
        candidate.startMinute,
        candidate.durationMinutes,
      ),
    )
    .map((candidate) => candidate.id);
}

export function proposeTimelineChange(
  item: TimelineItem,
  items: TimelineItem[],
  mode: TimelineManipulationMode,
  deltaMinutes: number,
  window: PlanningWindow,
): TimelineProposal {
  const windowStart = window.startHour * 60;
  const windowEnd = window.endHour * 60;
  let startMinute = item.startMinute;
  let durationMinutes = item.durationMinutes;

  if (mode === 'move') {
    const latestStart = Math.max(windowStart, windowEnd - durationMinutes);
    startMinute = Math.max(
      windowStart,
      Math.min(latestStart, snapMinutes(item.startMinute + deltaMinutes, SNAP_MINUTES)),
    );
  } else {
    const maximumDuration = Math.max(
      MIN_TASK_DURATION_MINUTES,
      windowEnd - item.startMinute,
    );
    durationMinutes = Math.max(
      MIN_TASK_DURATION_MINUTES,
      Math.min(
        maximumDuration,
        snapMinutes(item.durationMinutes + deltaMinutes, SNAP_MINUTES),
      ),
    );
  }

  return {
    startMinute,
    durationMinutes,
    conflictingItemIds: conflictingItemIds(item.id, startMinute, durationMinutes, items),
  };
}