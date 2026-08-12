/**
 * UI store (local UI state + transient toasts).
 * Spec: docs/24-state-management.md ("Local UI State"), docs/05-navigation.md
 *
 * Never treat this as product data. Only the small amount of state the docs
 * explicitly ask to preserve (selected calendar view/date) is persisted.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { toDateKey } from '@/utils/dates/dates';
import { createPersistStorage, storageKey } from '../persistence/storage';

export type CalendarViewMode = 'agenda' | 'day' | 'week' | 'month';
export type InsightsPeriod = 'day' | 'week';

export type Toast = {
  id: string;
  message: string;
  /** Optional single action, usually Undo. */
  actionLabel?: string;
  action?: () => void;
  tone?: 'neutral' | 'success' | 'warning' | 'destructive';
};

type UiState = {
  /** Date currently shown by Today / Calendar (YYYY-MM-DD). */
  selectedDateKey: string;
  calendarView: CalendarViewMode;
  insightsPeriod: InsightsPeriod;
  showCompleted: boolean;
  /** Free time slot selected for contextual creation. */
  selectedSlotMinute: number | null;
  toast: Toast | null;

  setSelectedDateKey: (dateKey: string) => void
  goToToday: () => void;
  setCalendarView: (view: CalendarViewMode) => void;
  setInsightsPeriod: (period: InsightsPeriod) => void;
  toggleShowCompleted: () => void;
  setSelectedSlotMinute: (minute: number | null) => void;
  showToast: (toast: Omit<Toast, 'id'>) => void;
  dismissToast: () => void;
};

let toastCounter = 0;

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      selectedDateKey: toDateKey(new Date()),
      calendarView: 'day',
      insightsPeriod: 'day',
      showCompleted: false,
      selectedSlotMinute: null,
      toast: null,

      setSelectedDateKey: (selectedDateKey) => set({ selectedDateKey }),
      goToToday: () => set({ selectedDateKey: toDateKey(new Date()) }),
      setCalendarView: (calendarView) => set({ calendarView }),
      setInsightsPeriod: (insightsPeriod) => set({ insightsPeriod }),
      toggleShowCompleted: () => set((state) => ({ showCompleted: !state.showCompleted })),
      setSelectedSlotMinute: (selectedSlotMinute) => set({ selectedSlotMinute }),
      showToast: (toast) => {
        toastCounter += 1;
        set({ toast: { ...toast, id: `toast_${toastCounter}` } });
      },
      dismissToast: () => set({ toast: null }),
    }),
    {
      name: storageKey('ui'),
      storage: createPersistStorage(),
      version: 1,
      // Preserve only what docs/05-navigation.md asks to preserve.
      partialize: (state) =>
        ({
          calendarView: state.calendarView,
          insightsPeriod: state.insightsPeriod,
          showCompleted: state.showCompleted,
        }) as unknown as UiState,
    },
  ),
);
