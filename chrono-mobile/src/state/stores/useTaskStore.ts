/**
 * Task store (local-first durable product data).
 * Spec: docs/10-task-system.md, docs/24-state-management.md
 *
 * All mutations are optimistic and immediate. Every destructive change records
 * an undo entry because the docs require reversible completion and deletion.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Priority, RepeatRule, Subtask, Task, TaskDraft } from '@/types/tasks';
import { addMinutes, toDateKey } from '@/utils/dates/dates';
import { createPersistStorage, storageKey } from '../persistence/storage';

export type UndoAction =
  | { kind: 'complete'; taskId: string; label: string }
  | { kind: 'reopen'; taskId: string; label: string }
  | { kind: 'delete'; task: Task; label: string }
  | { kind: 'reschedule'; taskId: string; previousStartAt: string | null; previousDuration: number | null; label: string };

type TaskState = {
  tasks: Task[];
  /** Single-slot undo, matching the toast-based recovery model in the docs. */
  lastUndo: UndoAction | null;

  createTask: (draft: TaskDraft) => Task;
  updateTask: (id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  completeTask: (id: string, at?: Date) => void;
  reopenTask: (id: string) => void;
  deleteTask: (id: string) => void;
  rescheduleTask: (id: string, startAt: string | null, durationMinutes?: number | null) => void;
  setDuration: (id: string, durationMinutes: number) => void;
  moveToInbox: (id: string) => void;
  addSubtask: (taskId: string, title: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  removeSubtask: (taskId: string, subtaskId: string) => void;
  undo: () => void;
  clearUndo: () => void;
  /** Test / onboarding helper. */
  replaceAll: (tasks: Task[]) => void;
};

let idCounter = 0;
export function createId(prefix = 'task'): string {
  idCounter += 1;
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now().toString(36)}_${idCounter}_${random}`;
}

export function makeTask(draft: TaskDraft, now: Date = new Date()): Task {
  const iso = now.toISOString();
  const startAt = draft.startAt ?? null;

  return {
    id: createId(),
    title: draft.title.trim(),
    notes: draft.notes,
    status: startAt ? 'scheduled' : 'inbox',
    startAt,
    durationMinutes: draft.durationMinutes ?? (startAt ? 30 : null),
    deadlineAt: draft.deadlineAt ?? null,
    priority: draft.priority ?? 'medium',
    category: draft.category ?? null,
    repeat: draft.repeat ?? { kind: 'none' },
    subtasks: [],
    aiSuggested: draft.aiSuggested ?? false,
    // Offline-first: everything starts pending until Phase 4 sync exists.
    syncState: 'pending',
    createdAt: iso,
    updatedAt: iso,
    completedAt: null,
  };
}

/** Next occurrence date for a repeating task, used on completion. */
export function nextOccurrence(startAt: string, repeat: RepeatRule): string | null {
  const date = new Date(startAt);

  switch (repeat.kind) {
    case 'daily':
      return addMinutes(date, 24 * 60).toISOString();
    case 'weekly':
      return addMinutes(date, 7 * 24 * 60).toISOString();
    case 'monthly': {
      const next = new Date(date);
      next.setMonth(next.getMonth() + 1);
      return next.toISOString();
    }
    case 'weekdays': {
      const next = new Date(date);
      do {
        next.setDate(next.getDate() + 1);
      } while (next.getDay() === 0 || next.getDay() === 6);
      return next.toISOString();
    }
    case 'weekends': {
      const next = new Date(date);
      do {
        next.setDate(next.getDate() + 1);
      } while (next.getDay() !== 0 && next.getDay() !== 6);
      return next.toISOString();
    }
    default:
      return null;
  }
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      lastUndo: null,

      createTask: (draft) => {
        const task = makeTask(draft);
        set((state) => ({ tasks: [...state.tasks, task] }));
        return task;
      },

      updateTask: (id, patch) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  ...patch,
                  status:
                    patch.status ??
                    (patch.startAt === null
                      ? 'inbox'
                      : patch.startAt && task.status === 'inbox'
                        ? 'scheduled'
                        : task.status),
                  updatedAt: new Date().toISOString(),
                  syncState: 'pending',
                }
              : task,
          ),
        }));
      },

      completeTask: (id, at = new Date()) => {
        const task = get().tasks.find((candidate) => candidate.id === id);
        if (!task) return;

        // Recurring completion completes the occurrence, not the series.
        const nextStart =
          task.repeat.kind !== 'none' && task.startAt
            ? nextOccurrence(task.startAt, task.repeat)
            : null;

        set((state) => ({
          tasks: state.tasks.map((candidate) =>
            candidate.id === id
              ? nextStart
                ? {
                    ...candidate,
                    startAt: nextStart,
                    status: 'scheduled',
                    completedAt: null,
                    updatedAt: at.toISOString(),
                    syncState: 'pending',
                  }
                : {
                    ...candidate,
                    status: 'completed',
                    completedAt: at.toISOString(),
                    updatedAt: at.toISOString(),
                    syncState: 'pending',
                  }
              : candidate,
          ),
          lastUndo: { kind: 'complete', taskId: id, label: 'Task completed' },
        }));
      },

      reopenTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: task.startAt ? 'scheduled' : 'inbox',
                  completedAt: null,
                  updatedAt: new Date().toISOString(),
                  syncState: 'pending',
                }
              : task,
          ),
          lastUndo: { kind: 'reopen', taskId: id, label: 'Task reopened' },
        }));
      },

      deleteTask: (id) => {
        const task = get().tasks.find((candidate) => candidate.id === id);
        if (!task) return;

        set((state) => ({
          tasks: state.tasks.filter((candidate) => candidate.id !== id),
          lastUndo: { kind: 'delete', task, label: 'Task deleted' },
        }));
      },

      rescheduleTask: (id, startAt, durationMinutes) => {
        const task = get().tasks.find((candidate) => candidate.id === id);
        if (!task) return;

        set((state) => ({
          tasks: state.tasks.map((candidate) =>
            candidate.id === id
              ? {
                  ...candidate,
                  startAt,
                  durationMinutes: durationMinutes ?? candidate.durationMinutes ?? 30,
                  status: startAt ? 'scheduled' : 'inbox',
                  updatedAt: new Date().toISOString(),
                  syncState: 'pending',
                }
              : candidate,
          ),
          lastUndo: {
            kind: 'reschedule',
            taskId: id,
            previousStartAt: task.startAt,
            previousDuration: task.durationMinutes,
            label: 'Task moved',
          },
        }));
      },

      setDuration: (id, durationMinutes) => {
        get().updateTask(id, { durationMinutes: Math.max(5, Math.round(durationMinutes)) });
      },

      moveToInbox: (id) => {
        get().rescheduleTask(id, null);
      },

      addSubtask: (taskId, title) => {
        const trimmed = title.trim();
        if (!trimmed) return;

        set((state) => ({
          tasks: state.tasks.map((task) => {
            if (task.id !== taskId) return task;
            const subtask: Subtask = {
              id: createId('sub'),
              title: trimmed,
              completed: false,
              order: task.subtasks.length,
            };
            return {
              ...task,
              subtasks: [...task.subtasks, subtask],
              updatedAt: new Date().toISOString(),
              syncState: 'pending',
            };
          }),
        }));
      },

      toggleSubtask: (taskId, subtaskId) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  subtasks: task.subtasks.map((subtask) =>
                    subtask.id === subtaskId
                      ? { ...subtask, completed: !subtask.completed }
                      : subtask,
                  ),
                  updatedAt: new Date().toISOString(),
                  syncState: 'pending',
                }
              : task,
          ),
        }));
      },

      removeSubtask: (taskId, subtaskId) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  subtasks: task.subtasks.filter((subtask) => subtask.id !== subtaskId),
                  updatedAt: new Date().toISOString(),
                  syncState: 'pending',
                }
              : task,
          ),
        }));
      },

      undo: () => {
        const action = get().lastUndo;
        if (!action) return;

        switch (action.kind) {
          case 'complete':
            set((state) => ({
              tasks: state.tasks.map((task) =>
                task.id === action.taskId
                  ? {
                      ...task,
                      status: task.startAt ? 'scheduled' : 'inbox',
                      completedAt: null,
                      updatedAt: new Date().toISOString(),
                    }
                  : task,
              ),
              lastUndo: null,
            }));
            return;
          case 'reopen':
            set((state) => ({
              tasks: state.tasks.map((task) =>
                task.id === action.taskId
                  ? {
                      ...task,
                      status: 'completed',
                      completedAt: new Date().toISOString(),
                      updatedAt: new Date().toISOString(),
                    }
                  : task,
              ),
              lastUndo: null,
            }));
            return;
          case 'delete':
            set((state) => ({ tasks: [...state.tasks, action.task], lastUndo: null }));
            return;
          case 'reschedule':
            set((state) => ({
              tasks: state.tasks.map((task) =>
                task.id === action.taskId
                  ? {
                      ...task,
                      startAt: action.previousStartAt,
                      durationMinutes: action.previousDuration,
                      status: action.previousStartAt ? 'scheduled' : 'inbox',
                      updatedAt: new Date().toISOString(),
                    }
                  : task,
              ),
              lastUndo: null,
            }));
            return;
          default:
            return;
        }
      },

      clearUndo: () => set({ lastUndo: null }),

      replaceAll: (tasks) => set({ tasks, lastUndo: null }),
    }),
    {
      name: storageKey('tasks'),
      storage: createPersistStorage(),
      version: 1,
      // Undo is transient; never persist it.
      partialize: (state) => ({ tasks: state.tasks }) as unknown as TaskState,
    },
  ),
);

// ---- Selectors ----------------------------------------------------------

export function selectTasksForDate(tasks: Task[], dateKey: string): Task[] {
  return tasks.filter(
    (task) =>
      task.status !== 'deleted' && task.startAt && toDateKey(new Date(task.startAt)) === dateKey,
  );
}

export function selectInbox(tasks: Task[]): Task[] {
  return tasks.filter((task) => task.status === 'inbox');
}

export function selectCompletedOn(tasks: Task[], dateKey: string): Task[] {
  return tasks.filter(
    (task) =>
      task.status === 'completed' &&
      task.completedAt &&
      toDateKey(new Date(task.completedAt)) === dateKey,
  );
}

export const PRIORITY_ORDER: Priority[] = ['critical', 'high', 'medium', 'low'];
