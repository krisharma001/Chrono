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

  /** Sheet host state — one sheet at a time (docs/05-navigation.md). */
  quickAddVisible: boolean;
  quickAddStartAt: string | null;
  editingTaskId: string | null;

  setSelectedDateKey: (dateKey: string) => void;
  goToToday: () => void;
  setCalendarView: (view: CalendarViewMode) => void;
  setInsightsPeriod: (period: InsightsPeriod) => void;
  toggleShowCompleted: () => void;
  setSelectedSlotMinute: (minute: number | null) => void;
  openQuickAdd: (startAt?: string | null) => void;
  closeQuickAdd: () => void;
  openTaskEditor: (taskId: string) => void;
  closeTaskEditor: () => void;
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
      quickAddVisible: false,
      quickAddStartAt: null,
      editingTaskId: null,

      setSelectedDateKey: (selectedDateKey) => set({ selectedDateKey }),

      goToToday: () => set({ selectedDateKey: toDateKey(new Date()) }),
      setCalendarView: (calendarView) => set({ calendarView }),
      setInsightsPeriod: (insightsPeriod) => set({ insightsPeriod }),
      toggleShowCompleted: () => set((state) => ({ showCompleted: !state.showCompleted })),
      setSelectedSlotMinute: (selectedSlotMinute) => set({ selectedSlotMinute }),
      openQuickAdd: (startAt = null) =>
        set({ quickAddVisible: true, quickAddStartAt: startAt, editingTaskId: null }),
      closeQuickAdd: () => set({ quickAddVisible: false, quickAddStartAt: null }),
      openTaskEditor: (taskId) =>
        set({ editingTaskId: taskId, quickAddVisible: false, quickAddStartAt: null }),
      closeTaskEditor: () => set({ editingTaskId: null }),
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
