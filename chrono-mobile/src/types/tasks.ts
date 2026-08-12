/**
 * Task domain types.
 * Spec: docs/10-task-system.md, docs/19-database.md
 */

import type { CategoryKey, PriorityKey } from '@/design/tokens/colors';

export type TaskStatus =
  | 'inbox'
  | 'scheduled'
  | 'completed'
  | 'skipped'
  | 'canceled'
  | 'deleted';

export type SyncState = 'synced' | 'pending' | 'conflicted';

export type Priority = PriorityKey;

export type Subtask = {
  id: string;
  title: string;
  completed: boolean;
  order: number;
};

export type RepeatRule =
  | { kind: 'none' }
  | { kind: 'daily' }
  | { kind: 'weekdays' }
  | { kind: 'weekends' }
  | { kind: 'weekly' }
  | { kind: 'monthly' };

export type Task = {
  id: string;
  title: string;
  notes?: string;
  status: TaskStatus;
  /** ISO timestamp of planned start. Null keeps the task in Inbox. */
  startAt: string | null;
  /** Planned length in minutes. Null means "no duration yet". */
  durationMinutes: number | null;
  /** Distinct from startAt — see docs/10-task-system.md ("Deadline"). */
  deadlineAt: string | null;
  priority: Priority;
  category: CategoryKey | null;
  repeat: RepeatRule;
  subtasks: Subtask[];
  /** True while an AI proposal has not been accepted yet. */
  aiSuggested: boolean;
  syncState: SyncState;
  createdAt: string;
  updatedAt: string;
  completedAt: string | null;
};

export type TaskDraft = {
  title: string;
  notes?: string;
  startAt?: string | null;
  durationMinutes?: number | null;
  deadlineAt?: string | null;
  priority?: Priority;
  category?: CategoryKey | null;
  repeat?: RepeatRule;
  aiSuggested?: boolean;
};

export type CategoryDefinition = {
  key: CategoryKey;
  name: string;
};

export const DEFAULT_CATEGORIES: CategoryDefinition[] = [
  { key: 'work', name: 'Work' },
  { key: 'study', name: 'Study' },
  { key: 'health', name: 'Health' },
  { key: 'fitness', name: 'Fitness' },
  { key: 'personal', name: 'Personal' },
  { key: 'meetings', name: 'Meetings' },
  { key: 'travel', name: 'Travel' },
  { key: 'finance', name: 'Finance' },
  { key: 'shopping', name: 'Shopping' },
  { key: 'reading', name: 'Reading' },
  { key: 'entertainment', name: 'Entertainment' },
];

export const DURATION_PRESETS = [15, 30, 45, 60, 90, 120] as const;
