/**
 * Haptics.
 * Spec: docs/03-design-system.md ("Haptics Direction"), docs/22-motion-system.md
 *
 * Haptics stay informative: only meaningful product events fire feedback.
 */

import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export type HapticEvent =
  | 'press'
  | 'taskCreated'
  | 'taskCompleted'
  | 'dragStart'
  | 'dragRelease'
  | 'conflict'
  | 'focusStart'
  | 'focusPause'
  | 'focusComplete'
  | 'undo';

let enabled = true;

export function setHapticsEnabled(next: boolean) {
  enabled = next;
}

export function haptic(event: HapticEvent): void {
  if (!enabled || Platform.OS === 'web') return;

  switch (event) {
    case 'press':
    case 'dragStart':
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      return;
    case 'dragRelease':
    case 'focusPause':
    case 'undo':
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      return;
    case 'taskCreated':
    case 'focusStart':
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return;
    case 'taskCompleted':
    case 'focusComplete':
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return;
    case 'conflict':
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    default:
      return;
  }
}
