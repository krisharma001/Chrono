/**
 * Quick Add parser tests.
 * Spec: docs/10-task-system.md ("Quick Add"), docs/28-testing.md
 *
 * Covers every example listed in the task-system doc.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ambiguityPrompt, parseQuickAdd } from '@/features/tasks/quickAddParser';
import { minutesSinceMidnight, toDateKey } from '@/utils/dates/dates';

// Thursday, 13 Aug 2026, 10:00 local.
const NOW = new Date(2026, 7, 13, 10, 0);

describe('duration parsing', () => {
  it('parses "for 90 min"', () => {
    const parsed = parseQuickAdd('Study finance tonight for 90 min', NOW);
    assert.equal(parsed.durationMinutes, 90);
  });

  it('parses "for 2 hours"', () => {
    const parsed = parseQuickAdd('Math assignment for 2 hours', NOW);
    assert.equal(parsed.durationMinutes, 120);
  });

  it('parses bare "30 minutes"', () => {
    const parsed = parseQuickAdd('Read Atomic Habits for 30 min', NOW);
    assert.equal(parsed.durationMinutes, 30);
  });

  it('leaves duration null when unspecified', () => {
    const parsed = parseQuickAdd('Call the bank', NOW);
    assert.equal(parsed.durationMinutes, null);
  });
});

describe('time parsing', () => {
  it('parses "tomorrow at 7" as 7 AM', () => {
    const parsed = parseQuickAdd('Gym tomorrow at 7', NOW);
    assert.ok(parsed.startAt);

    const start = new Date(parsed.startAt as string);
    assert.equal(toDateKey(start), '2026-08-14');
    assert.equal(start.getHours(), 7);
  });

  it('parses explicit "4 PM"', () => {
    const parsed = parseQuickAdd('Meeting with Alex Friday 4 PM', NOW);
    const start = new Date(parsed.startAt as string);
    assert.equal(start.getHours(), 16);
    assert.equal(toDateKey(start), '2026-08-14'); // next Friday
  });

  it('parses minutes in "at 9:45 am"', () => {
    const parsed = parseQuickAdd('Standup at 9:45 am tomorrow', NOW);
    const start = new Date(parsed.startAt as string);
    assert.equal(start.getHours(), 9);
    assert.equal(start.getMinutes(), 45);
  });

  it('maps "tonight" to an evening slot today', () => {
    const parsed = parseQuickAdd('Study finance tonight', NOW);
    const start = new Date(parsed.startAt as string);
    assert.equal(toDateKey(start), '2026-08-13');
    assert.equal(minutesSinceMidnight(start), 20 * 60);
  });

  it('rolls a passed time forward to tomorrow', () => {
    // 8 AM has already passed at 10 AM.
    const parsed = parseQuickAdd('Walk at 8 am', NOW);
    const start = new Date(parsed.startAt as string);
    assert.equal(toDateKey(start), '2026-08-14');
  });
});

describe('date parsing', () => {
  it('parses "today"', () => {
    const parsed = parseQuickAdd('Email the client today at 3 pm', NOW);
    assert.equal(toDateKey(new Date(parsed.startAt as string)), '2026-08-13');
  });

  it('treats a same-weekday reference as next week', () => {
    // NOW is a Thursday.
    const parsed = parseQuickAdd('Review deck Thursday at 2 pm', NOW);
    assert.equal(toDateKey(new Date(parsed.startAt as string)), '2026-08-20');
  });

  it('parses "next week"', () => {
    const parsed = parseQuickAdd('Plan trip next week at 11 am', NOW);
    assert.equal(toDateKey(new Date(parsed.startAt as string)), '2026-08-20');
  });
});

describe('recurrence parsing', () => {
  it('parses "every weekday"', () => {
    const parsed = parseQuickAdd('Every weekday at 8 meditate', NOW);
    assert.equal(parsed.repeat.kind, 'weekdays');
  });

  it('parses "daily"', () => {
    assert.equal(parseQuickAdd('Daily journal at 9 pm', NOW).repeat.kind, 'daily');
  });

  it('defaults to no recurrence', () => {
    assert.equal(parseQuickAdd('Buy groceries', NOW).repeat.kind, 'none');
  });
});

describe('category and priority inference', () => {
  it('infers fitness from "gym"', () => {
    assert.equal(parseQuickAdd('Gym tomorrow at 7', NOW).category, 'fitness');
  });

  it('infers study from "assignment"', () => {
    assert.equal(parseQuickAdd('Math assignment for 2 hours', NOW).category, 'study');
  });

  it('infers reading from "read"', () => {
    assert.equal(parseQuickAdd('Read Atomic Habits for 30 min', NOW).category, 'reading');
  });

  it('infers critical priority from "urgent"', () => {
    assert.equal(parseQuickAdd('Urgent: file the tax return', NOW).priority, 'critical');
  });

  it('leaves priority unset when not implied', () => {
    assert.equal(parseQuickAdd('Water the plants', NOW).priority, null);
  });
});

describe('title extraction', () => {
  it('removes recognised scheduling tokens', () => {
    assert.equal(parseQuickAdd('Gym tomorrow at 7', NOW).title, 'Gym');
  });

  it('keeps meaningful words', () => {
    assert.equal(parseQuickAdd('Study finance tonight for 90 min', NOW).title, 'Study finance');
  });

  it('falls back to raw input when nothing remains', () => {
    assert.equal(parseQuickAdd('tomorrow', NOW).title.length > 0, true);
  });
});

describe('ambiguity handling', () => {
  it('asks when a duration has no date or time', () => {
    const parsed = parseQuickAdd('Study for 2 hours', NOW);
    assert.equal(parsed.startAt, null);
    assert.deepEqual(parsed.missing, ['date', 'time']);
    assert.equal(ambiguityPrompt(parsed), 'When should Chrono schedule it?');
  });

  it('asks for a time when only a date is known', () => {
    const parsed = parseQuickAdd('Gym tomorrow', NOW);
    assert.equal(parsed.startAt, null);
    assert.deepEqual(parsed.missing, ['time']);
    assert.equal(ambiguityPrompt(parsed), 'Morning, afternoon, or evening?');
  });

  it('asks nothing when the schedule is complete', () => {
    const parsed = parseQuickAdd('Gym tomorrow at 7', NOW);
    assert.equal(ambiguityPrompt(parsed), null);
  });

  it('sends plain input to the Inbox without prompting', () => {
    const parsed = parseQuickAdd('Buy milk', NOW);
    assert.equal(parsed.startAt, null);
    assert.deepEqual(parsed.missing, []);
    assert.equal(ambiguityPrompt(parsed), null);
  });
});
