/**
 * Duration formatting tests.
 * Spec: docs/28-testing.md, docs/12-focus-mode.md
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  formatDuration,
  formatDurationCompact,
  formatOverdueBy,
  formatRemaining,
  formatStartsIn,
  formatTimer,
} from '@/utils/duration/duration';

describe('formatDuration', () => {
  it('formats minutes under an hour', () => {
    assert.equal(formatDuration(45), '45 min');
  });

  it('formats whole hours', () => {
    assert.equal(formatDuration(60), '1 hr');
    assert.equal(formatDuration(120), '2 hr');
  });

  it('formats hours with remaining minutes', () => {
    assert.equal(formatDuration(90), '1 hr 30 min');
  });

  it('never returns a negative duration', () => {
    assert.equal(formatDuration(-10), '0 min');
  });
});

describe('formatDurationCompact', () => {
  it('uses short units', () => {
    assert.equal(formatDurationCompact(45), '45m');
    assert.equal(formatDurationCompact(60), '1h');
    assert.equal(formatDurationCompact(90), '1h 30m');
  });
});

describe('formatTimer', () => {
  it('formats under an hour as m:ss', () => {
    assert.equal(formatTimer(25 * 60), '25:00');
    assert.equal(formatTimer(65), '1:05');
  });

  it('formats over an hour as h:mm:ss', () => {
    assert.equal(formatTimer(3900), '1:05:00');
  });

  it('clamps negatives to zero', () => {
    assert.equal(formatTimer(-5), '0:00');
  });
});

describe('relative status copy', () => {
  it('matches the doc examples', () => {
    assert.equal(formatRemaining(42), '42 min remaining');
    assert.equal(formatStartsIn(18), 'Starts in 18 min');
    assert.equal(formatOverdueBy(25), 'Overdue by 25 min');
  });

  it('handles boundary values gracefully', () => {
    assert.equal(formatRemaining(0), 'Less than a minute');
    assert.equal(formatStartsIn(0), 'Starting now');
    assert.equal(formatStartsIn(-5), 'Starting now');
    assert.equal(formatOverdueBy(0), 'Overdue by 1 min');
  });
});
