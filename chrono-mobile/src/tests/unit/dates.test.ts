/**
 * Date math tests.
 * Spec: docs/28-testing.md — "Tests should cover: Date math."
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addDays,
  clampMinute,
  dateAtMinute,
  formatFullDate,
  formatHourLabel,
  formatMinuteOfDay,
  formatTimeRange,
  fromDateKey,
  greetingForDate,
  isSameDay,
  minutesSinceMidnight,
  rangesOverlap,
  relativeDayLabel,
  snapMinutes,
  startOfDay,
  startOfWeek,
  toDateKey,
} from '@/utils/dates/dates';

describe('date keys', () => {
  it('uses local time, not UTC', () => {
    // 00:30 local must stay on the same local date even in +5:30 offsets.
    const date = new Date(2026, 7, 13, 0, 30);
    assert.equal(toDateKey(date), '2026-08-13');
  });

  it('round-trips through fromDateKey', () => {
    const key = '2026-02-28';
    assert.equal(toDateKey(fromDateKey(key)), key);
  });

  it('handles month rollover', () => {
    const date = new Date(2026, 0, 31);
    assert.equal(toDateKey(addDays(date, 1)), '2026-02-01');
  });

  it('handles leap years', () => {
    const date = new Date(2028, 1, 28);
    assert.equal(toDateKey(addDays(date, 1)), '2028-02-29');
  });
});

describe('minute helpers', () => {
  it('converts a date to minutes since midnight', () => {
    assert.equal(minutesSinceMidnight(new Date(2026, 7, 13, 14, 30)), 870);
  });

  it('creates a date at a given minute of day', () => {
    const day = new Date(2026, 7, 13, 18, 45);
    const result = dateAtMinute(day, 9 * 60 + 15);
    assert.equal(result.getHours(), 9);
    assert.equal(result.getMinutes(), 15);
    assert.equal(toDateKey(result), '2026-08-13');
  });

  it('snaps to the nearest interval', () => {
    assert.equal(snapMinutes(62, 5), 60);
    assert.equal(snapMinutes(63, 5), 65);
    assert.equal(snapMinutes(63, 0), 63);
  });

  it('clamps to a valid day range', () => {
    assert.equal(clampMinute(-30), 0);
    assert.equal(clampMinute(5000), 1439);
  });
});

describe('overlap detection', () => {
  it('detects overlapping ranges', () => {
    assert.equal(rangesOverlap(540, 60, 570, 30), true);
  });

  it('treats touching ranges as non-overlapping', () => {
    // 9:00-10:00 and 10:00-11:00 do not conflict.
    assert.equal(rangesOverlap(540, 60, 600, 60), false);
  });

  it('detects fully contained ranges', () => {
    assert.equal(rangesOverlap(540, 120, 570, 15), true);
  });
});

describe('formatting', () => {
  it('formats 12-hour times without a leading zero', () => {
    assert.equal(formatMinuteOfDay(9 * 60 + 5), '9:05 AM');
    assert.equal(formatMinuteOfDay(13 * 60), '1:00 PM');
    assert.equal(formatMinuteOfDay(0), '12:00 AM');
    assert.equal(formatMinuteOfDay(12 * 60), '12:00 PM');
  });

  it('formats 24-hour times with padding', () => {
    assert.equal(formatMinuteOfDay(9 * 60 + 5, true), '09:05');
    assert.equal(formatMinuteOfDay(13 * 60, true), '13:00');
  });

  it('formats hour labels', () => {
    assert.equal(formatHourLabel(7), '7 AM');
    assert.equal(formatHourLabel(0), '12 AM');
    assert.equal(formatHourLabel(7, true), '07');
  });

  it('formats a time range', () => {
    assert.equal(formatTimeRange(10 * 60 + 30, 60), '10:30 AM – 11:30 AM');
  });

  it('formats a full date', () => {
    assert.equal(formatFullDate(new Date(2026, 7, 13)), 'Thursday, August 13');
  });
});

describe('relative labels', () => {
  const now = new Date(2026, 7, 13, 12, 0);

  it('labels today, tomorrow and yesterday', () => {
    assert.equal(relativeDayLabel(now, now), 'Today');
    assert.equal(relativeDayLabel(addDays(now, 1), now), 'Tomorrow');
    assert.equal(relativeDayLabel(addDays(now, -1), now), 'Yesterday');
  });

  it('labels nearby days by weekday name', () => {
    assert.equal(relativeDayLabel(addDays(now, 3), now), 'Sunday');
  });

  it('falls back to a short date beyond a week', () => {
    assert.equal(relativeDayLabel(addDays(now, 20), now), 'Sep 2');
  });
});

describe('greeting windows', () => {
  it('matches the windows in docs/09-today-screen.md', () => {
    assert.equal(greetingForDate(new Date(2026, 7, 13, 5, 0)), 'Good Morning');
    assert.equal(greetingForDate(new Date(2026, 7, 13, 11, 59)), 'Good Morning');
    assert.equal(greetingForDate(new Date(2026, 7, 13, 12, 0)), 'Good Afternoon');
    assert.equal(greetingForDate(new Date(2026, 7, 13, 17, 0)), 'Good Evening');
    assert.equal(greetingForDate(new Date(2026, 7, 13, 23, 0)), 'Good Night');
    assert.equal(greetingForDate(new Date(2026, 7, 13, 2, 0)), 'Good Night');
  });
});

describe('week and day boundaries', () => {
  it('starts the week on Sunday by default', () => {
    // 2026-08-13 is a Thursday.
    assert.equal(toDateKey(startOfWeek(new Date(2026, 7, 13))), '2026-08-09');
  });

  it('zeroes the time at start of day', () => {
    const start = startOfDay(new Date(2026, 7, 13, 22, 45, 30));
    assert.equal(start.getHours(), 0);
    assert.equal(start.getMinutes(), 0);
    assert.equal(start.getSeconds(), 0);
  });

  it('compares days ignoring time', () => {
    assert.equal(isSameDay(new Date(2026, 7, 13, 1), new Date(2026, 7, 13, 23)), true);
    assert.equal(isSameDay(new Date(2026, 7, 13), new Date(2026, 7, 14)), false);
  });
});
