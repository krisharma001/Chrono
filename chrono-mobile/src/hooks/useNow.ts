/**
 * useNow — ticking clock for the current time indicator and timers.
 * Spec: docs/09-today-screen.md ("Current Time Indicator"), docs/12-focus-mode.md
 *
 * Updates on an aligned interval and refreshes when the app returns to the
 * foreground so the timeline never shows a stale "now".
 */

import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

export function useNow(intervalMs = 60_000): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), intervalMs);

    const subscription = AppState.addEventListener('change', (status) => {
      if (status === 'active') setNow(new Date());
    });

    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [intervalMs]);

  return now;
}
