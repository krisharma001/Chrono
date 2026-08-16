import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { taskToTimelineItem } from '@/features/timeline/buildTimeline';
import {
  MIN_TASK_DURATION_MINUTES,
  pixelDeltaToMinutes,
  proposeTimelineChange,
} from '@/features/timeline/timelineManipulation';
import type { TimelineItem } from '@/types/timeline';
import { scheduledAt } from '../fixtures/tasks';

const DAY = new Date(2026, 7, 13);
const WINDOW = { startHour: 6, endHour: 23 };

function itemAt(hour: number, minute: number, duration: number): TimelineItem {
  const item = taskToTimelineItem(scheduledAt(DAY, hour, minute, duration));
  assert.ok(item);
  return item;
}

describe('timeline manipulation', () => {
  it('converts pixels to five-minute snapped deltas', () => {
    assert.equal(pixelDeltaToMinutes(34, 68), 30);
    assert.equal(pixelDeltaToMinutes(8, 68), 5);
    assert.equal(pixelDeltaToMinutes(-8, 68), -5);
  });

  it('moves an item while preserving duration', () => {
    const item = itemAt(9, 0, 45);
    const proposal = proposeTimelineChange(item, [item], 'move', 35, WINDOW);

    assert.equal(proposal.startMinute, 9 * 60 + 35);
    assert.equal(proposal.durationMinutes, 45);
  });

  it('snaps an off-grid task to the absolute five-minute grid', () => {
    const item = itemAt(9, 2, 43);
    const moved = proposeTimelineChange(item, [item], 'move', 5, WINDOW);
    const resized = proposeTimelineChange(item, [item], 'resize', 5, WINDOW);

    assert.equal(moved.startMinute, 9 * 60 + 5);
    assert.equal(resized.durationMinutes, 50);
  });

  it('clamps moves to the planning window', () => {
    const item = itemAt(9, 0, 60);

    assert.equal(proposeTimelineChange(item, [item], 'move', -500, WINDOW).startMinute, 6 * 60);
    assert.equal(proposeTimelineChange(item, [item], 'move', 1000, WINDOW).startMinute, 22 * 60);
  });

  it('resizes without going below the minimum duration', () => {
    const item = itemAt(9, 0, 30);
    const proposal = proposeTimelineChange(item, [item], 'resize', -100, WINDOW);

    assert.equal(proposal.startMinute, 9 * 60);
    assert.equal(proposal.durationMinutes, MIN_TASK_DURATION_MINUTES);
  });

  it('previews overlaps and ignores the item being manipulated', () => {
    const item = itemAt(9, 0, 30);
    const occupied = itemAt(10, 0, 60);
    const proposal = proposeTimelineChange(item, [item, occupied], 'move', 45, WINDOW);

    assert.deepEqual(proposal.conflictingItemIds, [occupied.id]);
  });

  it('does not conflict with completed items', () => {
    const item = itemAt(9, 0, 30);
    const completed = { ...itemAt(10, 0, 60), completed: true };
    const proposal = proposeTimelineChange(item, [item, completed], 'move', 60, WINDOW);

    assert.deepEqual(proposal.conflictingItemIds, []);
  });
});