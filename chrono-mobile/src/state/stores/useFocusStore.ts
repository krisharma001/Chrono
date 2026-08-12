/**
 * Focus session store.
 * Spec: docs/12-focus-mode.md, docs/24-state-management.md
 *
 * A single active session at a time. Elapsed time is derived from timestamps,
 * not from tick counting, so backgrounding the app cannot drift the timer.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { POMODORO, type FocusMode, type FocusPhase, type FocusSession } from '@/types/focus';
import { createPersistStorage, storageKey } from '../persistence/storage';
import { createId } from './useTaskStore';

export type ActiveFocus = {
  id: string;
  taskId: string | null;
  taskTitle: string | null;
  mode: FocusMode;
  plannedMinutes: number | null;
  phase: FocusPhase;
  /** ISO time the current running segment began. Null while paused. */
  segmentStartedAt: string | null;
  /** Seconds accumulated from previous segments. */
  accumulatedSeconds: number;
  startedAt: string;
  completedCycles: number;
  interruptions: number;
};

type FocusState = {
  active: ActiveFocus | null;
  history: FocusSession[];

  start: (options: {
    taskId?: string | null;
    taskTitle?: string | null;
    mode?: FocusMode;
    plannedMinutes?: number | null;
  }) => void;
  pause: () => void;
  resume: () => void;
  /** Ends the session and writes history. */
  end: (options?: { completedTask?: boolean }) => FocusSession | null;
  startBreak: () => void;
  endBreak: () => void;
  discard: () => void;
  clearHistory: () => void;
};

export function elapsedSeconds(active: ActiveFocus, now: Date = new Date()): number {
  if (!active.segmentStartedAt) return active.accumulatedSeconds;
  const segment = Math.max(
    0,
    Math.floor((now.getTime() - new Date(active.segmentStartedAt).getTime()) / 1000),
  );
  return active.accumulatedSeconds + segment;
}

export function remainingSeconds(active: ActiveFocus, now: Date = new Date()): number | null {
  if (active.plannedMinutes === null) return null;
  return Math.max(0, active.plannedMinutes * 60 - elapsedSeconds(active, now));
}

export function progressRatio(active: ActiveFocus, now: Date = new Date()): number {
  if (!active.plannedMinutes) return 0;
  const total = active.plannedMinutes * 60;
  return Math.min(1, elapsedSeconds(active, now) / total);
}

function defaultPlannedMinutes(mode: FocusMode, requested?: number | null): number | null {
  if (requested !== undefined && requested !== null) return requested;
  if (mode === 'pomodoro') return POMODORO.focusMinutes;
  if (mode === 'timer') return 25;
  return null; // stopwatch + flow are open-ended
}

export const useFocusStore = create<FocusState>()(
  persist(
    (set, get) => ({
      active: null,
      history: [],

      start: ({ taskId = null, taskTitle = null, mode = 'timer', plannedMinutes }) => {
        const now = new Date().toISOString();
        set({
          active: {
            id: createId('focus'),
            taskId,
            taskTitle,
            mode,
            plannedMinutes: defaultPlannedMinutes(mode, plannedMinutes),
            phase: 'running',
            segmentStartedAt: now,
            accumulatedSeconds: 0,
            startedAt: now,
            completedCycles: 0,
            interruptions: 0,
          },
        });
      },

      pause: () => {
        const active = get().active;
        if (!active || active.phase !== 'running') return;

        set({
          active: {
            ...active,
            phase: 'paused',
            accumulatedSeconds: elapsedSeconds(active),
            segmentStartedAt: null,
            interruptions: active.interruptions + 1,
          },
        });
      },

      resume: () => {
        const active = get().active;
        if (!active || active.phase === 'running') return;

        set({
          active: {
            ...active,
            phase: 'running',
            segmentStartedAt: new Date().toISOString(),
          },
        });
      },

      end: ({ completedTask = false } = {}) => {
        const active = get().active;
        if (!active) return null;

        const session: FocusSession = {
          id: active.id,
          taskId: active.taskId,
          taskTitle: active.taskTitle,
          mode: active.mode,
          plannedMinutes: active.plannedMinutes,
          startedAt: active.startedAt,
          endedAt: new Date().toISOString(),
          focusedSeconds: elapsedSeconds(active),
          completedTask,
          interruptions: active.interruptions,
        };

        set((state) => ({ active: null, history: [session, ...state.history].slice(0, 200) }));
        return session;
      },

      startBreak: () => {
        const active = get().active;
        if (!active) return;

        set({
          active: {
            ...active,
            phase: 'break',
            accumulatedSeconds: 0,
            segmentStartedAt: new Date().toISOString(),
            completedCycles: active.completedCycles + 1,
            plannedMinutes:
              active.completedCycles + 1 >= POMODORO.cyclesBeforeLongBreak
                ? POMODORO.longBreakMinutes
                : POMODORO.breakMinutes,
          },
        });
      },

      endBreak: () => {
        const active = get().active;
        if (!active) return;

        set({
          active: {
            ...active,
            phase: 'running',
            accumulatedSeconds: 0,
            segmentStartedAt: new Date().toISOString(),
            plannedMinutes: POMODORO.focusMinutes,
          },
        });
      },

      discard: () => set({ active: null }),

      clearHistory: () => set({ history: [] }),
    }),
    {
      name: storageKey('focus'),
      storage: createPersistStorage(),
      version: 1,
    },
  ),
);

// ---- Derived helpers ----------------------------------------------------

export function totalFocusedMinutes(history: FocusSession[]): number {
  return Math.round(history.reduce((sum, session) => sum + session.focusedSeconds, 0) / 60);
}

export function sessionsOnDate(history: FocusSession[], dateKey: string): FocusSession[] {
  return history.filter((session) => session.startedAt.slice(0, 10) === dateKey);
}
