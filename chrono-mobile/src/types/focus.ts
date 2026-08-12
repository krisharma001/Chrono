/**
 * Focus types.
 * Spec: docs/12-focus-mode.md
 */

export type FocusMode = 'timer' | 'pomodoro' | 'stopwatch' | 'flow';

export type FocusPhase = 'idle' | 'running' | 'paused' | 'break' | 'completed';

export type FocusScene =
  | 'minimalWhite'
  | 'darkGlass'
  | 'morningSky'
  | 'ocean'
  | 'forest'
  | 'aurora'
  | 'midnight'
  | 'paper';

export type FocusSession = {
  id: string;
  taskId: string | null;
  taskTitle: string | null;
  mode: FocusMode;
  /** Planned length in minutes. Null for stopwatch / flow. */
  plannedMinutes: number | null;
  startedAt: string;
  endedAt: string | null;
  /** Accumulated focused seconds, excluding paused time. */
  focusedSeconds: number;
  completedTask: boolean;
  interruptions: number;
};

export const POMODORO = {
  focusMinutes: 25,
  breakMinutes: 5,
  longBreakMinutes: 15,
  cyclesBeforeLongBreak: 4,
} as const;

export const FOCUS_DURATION_PRESETS = [15, 25, 45, 60, 90] as const;
