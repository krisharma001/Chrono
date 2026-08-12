/**
 * Timeline types.
 * Spec: docs/09-today-screen.md, docs/21-component-library.md
 *
 * Today and Calendar render the same timeline model at different scales.
 */

import type { CategoryKey } from '@/design/tokens/colors';
import type { Priority, SyncState, Task } from './tasks';

export type TimelineItemKind = 'task' | 'event' | 'routine' | 'reminder' | 'break' | 'focus';

export type TimelineItem = {
  id: string;
  kind: TimelineItemKind;
  title: string;
  /** Minutes since local midnight. */
  startMinute: number;
  durationMinutes: number;
  category: CategoryKey | null;
  priority: Priority | null;
  completed: boolean;
  /** Imported calendar items cannot be edited in Chrono. */
  readOnly: boolean;
  aiSuggested: boolean;
  syncState: SyncState;
  /** Source task when kind === 'task'. */
  task?: Task;
  /** Calendar source name for imported events. */
  sourceName?: string;
};

export type FreeTimeBlock = {
  id: string;
  startMinute: number;
  durationMinutes: number;
  /** Optional quiet suggestion, e.g. "Good window for reading". */
  suggestion?: string;
};

export type TimelineConflict = {
  itemId: string;
  conflictingItemId: string;
};

export type TimelineDay = {
  /** Local date key, YYYY-MM-DD. */
  dateKey: string;
  items: TimelineItem[];
  freeBlocks: FreeTimeBlock[];
  conflicts: TimelineConflict[];
  completed: TimelineItem[];
};

/** Timeline zoom levels from docs/09-today-screen.md ("Hour Height"). */
export type TimelineZoom = 'compact' | 'standard' | 'detailed';

export const HOUR_HEIGHT: Record<TimelineZoom, number> = {
  compact: 44,
  standard: 68,
  detailed: 104,
};

/** Default snap interval while dragging (docs/09-today-screen.md). */
export const SNAP_MINUTES = 5;

/** Minimum card height keeps short tasks tappable. */
export const MIN_CARD_HEIGHT = 56;
