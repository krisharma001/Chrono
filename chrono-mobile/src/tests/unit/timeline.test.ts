/**
 * Timeline derivation tests.
 * Spec: docs/28-testing.md — "Conflict detection", docs/09-today-screen.md
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  DEFAULT_PLANNING_WINDOW,
  buildTimelineDay,
  busiestWindow,
  currentItem,
  defaultScrollMinute,
  findFreeBlocks,
  isConflicted,
  nextItem,
  overdueItems,
  totalFreeMinutes,
  totalScheduledMinutes,
} from '@/features/timeline/buildTimeline';
import { scheduledAt } from '../fixtures/tasks';
import { toDateKey } from '@/utils/dates/dates';

const DAY = new Date(2026, 7, 13);
const DAY_KEY = toDateKey(DAY);
const WINDOW = DEFAULT_PLANNING_WINDOW; // 6:00 → 23:00

describe('buildTimelineDay', () => {
  it('only includes tasks scheduled on the requested day', () => {
    const tasks = [
      scheduledAt(DAY, 9, 0, 60),
      scheduledAt(new Date(2026, 7, 14), 9, 0, 60),
      scheduledAt(DAY, 14, 0, 30),
    ];

    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    assert.equal(day.items.length, 2);
  });

  it('excludes inbox tasks (no start time)', () => {
    const tasks = [scheduledAt(DAY, 9, 0, 60), scheduledAt(DAY, 10, 0, 30, { startAt: null, status: 'inbox' })];
    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    assert.equal(day.items.length, 1);
  });

  it('separates completed items into their own bucket', () => {
    const tasks = [
      scheduledAt(DAY, 9, 0, 60),
      scheduledAt(DAY, 11, 0, 60, { status: 'completed', completedAt: DAY.toISOString() }),
    ];

    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    assert.equal(day.items.length, 1);
    assert.equal(day.completed.length, 1);
  });

  it('sorts items chronologically', () => {
    const tasks = [scheduledAt(DAY, 15, 0, 30), scheduledAt(DAY, 8, 0, 30), scheduledAt(DAY, 11, 0, 30)];
    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    assert.deepEqual(
      day.items.map((item) => item.startMinute),
      [8 * 60, 11 * 60, 15 * 60],
    );
  });

  it('defaults missing duration to 30 minutes', () => {
    const day = buildTimelineDay([scheduledAt(DAY, 9, 0, 0, { durationMinutes: null })], DAY_KEY, WINDOW);
    assert.equal(day.items[0]?.durationMinutes, 30);
  });
});

describe('conflict detection', () => {
  it('flags overlapping items in both directions', () => {
    const a = scheduledAt(DAY, 9, 0, 60);
    const b = scheduledAt(DAY, 9, 30, 60);
    const day = buildTimelineDay([a, b], DAY_KEY, WINDOW);

    assert.equal(isConflicted(day, a.id), true);
    assert.equal(isConflicted(day, b.id), true);
  });

  it('does not flag back-to-back items', () => {
    const a = scheduledAt(DAY, 9, 0, 60);
    const b = scheduledAt(DAY, 10, 0, 60);
    const day = buildTimelineDay([a, b], DAY_KEY, WINDOW);

    assert.equal(day.conflicts.length, 0);
  });

  it('ignores completed items when detecting conflicts', () => {
    const a = scheduledAt(DAY, 9, 0, 60, { status: 'completed', completedAt: DAY.toISOString() });
    const b = scheduledAt(DAY, 9, 30, 60);
    const day = buildTimelineDay([a, b], DAY_KEY, WINDOW);

    assert.equal(day.conflicts.length, 0);
  });
});

describe('free time blocks', () => {
  it('fills the whole window when nothing is scheduled', () => {
    const blocks = findFreeBlocks([], WINDOW);
    assert.equal(blocks.length, 1);
    assert.equal(blocks[0]?.startMinute, 6 * 60);
    assert.equal(blocks[0]?.durationMinutes, 17 * 60);
  });

  it('creates gaps around scheduled items', () => {
    const day = buildTimelineDay([scheduledAt(DAY, 9, 0, 60)], DAY_KEY, WINDOW);
    // 6:00-9:00 before, 10:00-23:00 after.
    assert.equal(day.freeBlocks.length, 2);
    assert.equal(day.freeBlocks[0]?.durationMinutes, 3 * 60);
    assert.equal(day.freeBlocks[1]?.startMinute, 10 * 60);
  });

  it('ignores gaps shorter than the minimum useful window', () => {
    const tasks = [scheduledAt(DAY, 9, 0, 60), scheduledAt(DAY, 10, 5, 60)];
    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    // The 5-minute gap is not surfaced.
    assert.equal(
      day.freeBlocks.some((block) => block.durationMinutes === 5),
      false,
    );
  });

  it('merges overlapping busy ranges before computing gaps', () => {
    const tasks = [scheduledAt(DAY, 9, 0, 120), scheduledAt(DAY, 10, 0, 120)];
    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    // Busy 9:00-12:00 merged, so free blocks are 6-9 and 12-23.
    assert.equal(day.freeBlocks.length, 2);
    assert.equal(day.freeBlocks[1]?.startMinute, 12 * 60);
  });

  it('totals free and scheduled minutes', () => {
    const day = buildTimelineDay([scheduledAt(DAY, 9, 0, 60)], DAY_KEY, WINDOW);
    assert.equal(totalScheduledMinutes(day), 60);
    assert.equal(totalFreeMinutes(day), 16 * 60);
  });
});

describe('current / next / overdue', () => {
  const tasks = [scheduledAt(DAY, 9, 0, 60), scheduledAt(DAY, 14, 0, 60)];
  const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);

  it('finds the item in progress', () => {
    const now = new Date(2026, 7, 13, 9, 30);
    assert.equal(currentItem(day, now)?.startMinute, 9 * 60);
  });

  it('returns null when nothing is in progress', () => {
    const now = new Date(2026, 7, 13, 12, 0);
    assert.equal(currentItem(day, now), null);
  });

  it('never reports a current item for another day', () => {
    const otherDay = new Date(2026, 7, 14, 9, 30);
    assert.equal(currentItem(day, otherDay), null);
  });

  it('finds the next upcoming item', () => {
    const now = new Date(2026, 7, 13, 10, 30);
    assert.equal(nextItem(day, now)?.startMinute, 14 * 60);
  });

  it('lists items whose window already passed', () => {
    const now = new Date(2026, 7, 13, 12, 0);
    const overdue = overdueItems(day, now);
    assert.equal(overdue.length, 1);
    assert.equal(overdue[0]?.startMinute, 9 * 60);
  });
});

describe('busiestWindow', () => {
  it('returns null for an empty day', () => {
    assert.equal(busiestWindow(buildTimelineDay([], DAY_KEY, WINDOW)), null);
  });

  it('finds the densest cluster of items', () => {
    const tasks = [
      scheduledAt(DAY, 7, 0, 30),
      scheduledAt(DAY, 14, 0, 60),
      scheduledAt(DAY, 15, 0, 60),
      scheduledAt(DAY, 16, 0, 60),
    ];
    const day = buildTimelineDay(tasks, DAY_KEY, WINDOW);
    const window = busiestWindow(day);

    assert.equal(window?.startMinute, 14 * 60);
    assert.equal(window?.endMinute, 17 * 60);
  });
});

describe('defaultScrollMinute', () => {
  it('centers slightly before the active task', () => {
    const day = buildTimelineDay([scheduledAt(DAY, 14, 0, 60)], DAY_KEY, WINDOW);
    const now = new Date(2026, 7, 13, 14, 30);
    assert.equal(defaultScrollMinute(day, now, WINDOW), 13 * 60);
  });

  it('falls back to the window start on an empty day', () => {
    const day = buildTimelineDay([], DAY_KEY, WINDOW);
    const now = new Date(2026, 7, 14, 3, 0);
    assert.equal(defaultScrollMinute(day, now, WINDOW), 6 * 60);
  });

  it('never scrolls above the planning window', () => {
    const day = buildTimelineDay([scheduledAt(DAY, 6, 30, 30)], DAY_KEY, WINDOW);
    const now = new Date(2026, 7, 13, 6, 0);
    assert.equal(defaultScrollMinute(day, now, WINDOW), 6 * 60);
  });
});
