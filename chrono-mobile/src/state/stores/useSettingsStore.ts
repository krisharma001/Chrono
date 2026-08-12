/**
 * Settings store (local durable preferences).
 * Spec: docs/14-settings.md, docs/24-state-management.md
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { AppearancePreference } from '@/design/theme/ThemeProvider';
import { setHapticsEnabled } from '@/design/haptics/haptics';
import type { FocusScene } from '@/types/focus';
import type { TimelineZoom } from '@/types/timeline';
import { createPersistStorage, storageKey } from '../persistence/storage';

type SettingsState = {
  appearance: AppearancePreference;
  use24HourTime: boolean;
  hapticsEnabled: boolean;
  /** Planning window from onboarding wake/sleep questions. */
  dayStartHour: number;
  dayEndHour: number;
  timelineZoom: TimelineZoom;
  focusScene: FocusScene;
  aiEnabled: boolean;
  notificationsEnabled: boolean;
  onboardingComplete: boolean;
  displayName: string | null;

  setAppearance: (value: AppearancePreference) => void;
  setUse24HourTime: (value: boolean) => void;
  setHaptics: (value: boolean) => void;
  setPlanningWindow: (startHour: number, endHour: number) => void;
  setTimelineZoom: (zoom: TimelineZoom) => void;
  setFocusScene: (scene: FocusScene) => void;
  setAiEnabled: (value: boolean) => void;
  setNotificationsEnabled: (value: boolean) => void;
  completeOnboarding: (displayName?: string) => void;
  resetOnboarding: () => void;
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      appearance: 'system',
      use24HourTime: false,
      hapticsEnabled: true,
      dayStartHour: 6,
      dayEndHour: 23,
      timelineZoom: 'standard',
      focusScene: 'minimalWhite',
      aiEnabled: true,
      notificationsEnabled: false,
      onboardingComplete: false,
      displayName: null,

      setAppearance: (appearance) => set({ appearance }),
      setUse24HourTime: (use24HourTime) => set({ use24HourTime }),
      setHaptics: (hapticsEnabled) => {
        setHapticsEnabled(hapticsEnabled);
        set({ hapticsEnabled });
      },
      setPlanningWindow: (dayStartHour, dayEndHour) =>
        set({
          dayStartHour: Math.max(0, Math.min(23, dayStartHour)),
          dayEndHour: Math.max(1, Math.min(24, dayEndHour)),
        }),
      setTimelineZoom: (timelineZoom) => set({ timelineZoom }),
      setFocusScene: (focusScene) => set({ focusScene }),
      setAiEnabled: (aiEnabled) => set({ aiEnabled }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
      completeOnboarding: (displayName) =>
        set((state) => ({
          onboardingComplete: true,
          displayName: displayName?.trim() ? displayName.trim() : state.displayName,
        })),
      resetOnboarding: () => set({ onboardingComplete: false }),
    }),
    {
      name: storageKey('settings'),
      storage: createPersistStorage(),
      version: 1,
      onRehydrateStorage: () => (state) => {
        if (state) setHapticsEnabled(state.hapticsEnabled);
      },
    },
  ),
);
