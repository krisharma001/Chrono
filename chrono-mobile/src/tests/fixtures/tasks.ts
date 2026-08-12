/**
 * Test fixtures.
 * Spec: docs/28-testing.md ("Testing Structure")
 *
 * Plain objects only — fixtures must not import stores, so unit tests stay
 * free of React Native / AsyncStorage dependencies.
 */

import type { Task, TaskStatus } from '@/types/tasks';
import type { CategoryKey } from '@/design/tokens/colors';

let counter = 0;

export function makeFixtureTask(overrides: Partial<Task> = {}): Task {
  counter += 1;
  const created = '2026-08-13T00:00:00.000Z';

  return {
    id: `fixture_${counter}`,
    title: `Task ${counter}`,
    status: 'scheduled' as TaskStatus,
    startAt: null,
    durationMinutes: 60,
    deadlineAt: null,
    priority: 'medium',
    category: null,
    repeat: { kind: 'none' },
    subtasks: [],
    aiSuggested: false,
    syncState: 'synced',
    createdAt: created,
    updatedAt: created,
    completedAt: null,
    ...overrides,
  };
}

/** Builds a task scheduled at a local hour/minute on the given day. */
export function scheduledAt(
  day: Date,
  hour: number,
  minute: number,
  durationMinutes: number,
  overrides: Partial<Task> = {},
): Task {
  const start = new Date(day);
  start.setHours(hour, minute, 0, 0);

  return makeFixtureTask({
    startAt: start.toISOString(),
    durationMinutes,
    status: 'scheduled',
    ...overrides,
  });
}

export const CATEGORY_WORK: CategoryKey = 'work';
