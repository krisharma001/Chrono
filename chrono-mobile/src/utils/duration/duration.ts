/**
 * Duration formatting.
 * Spec: docs/09-today-screen.md, docs/12-focus-mode.md
 *
 * Pure functions only.
 */

/** "45 min", "1 hr", "1 hr 30 min". */
export function formatDuration(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  if (safe < 60) return `${safe} min`;

  const hours = Math.floor(safe / 60);
  const rest = safe % 60;
  if (rest === 0) return `${hours} hr`;
  return `${hours} hr ${rest} min`;
}

/** Compact variant for dense surfaces: "45m", "1h", "1h 30m". */
export function formatDurationCompact(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  if (safe < 60) return `${safe}m`;
  const hours = Math.floor(safe / 60);
  const rest = safe % 60;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

/** Timer display with tabular digits: "25:00", "1:05:00". */
export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  const mm = `${minutes}`.padStart(hours > 0 ? 2 : 1, '0');
  const ss = `${seconds}`.padStart(2, '0');
  return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

/** "42 min remaining" / "Starts in 18 min" style relative status. */
export function formatRemaining(minutes: number): string {
  const safe = Math.max(0, Math.round(minutes));
  if (safe < 1) return 'Less than a minute';
  return `${formatDuration(safe)} remaining`;
}

export function formatStartsIn(minutes: number): string {
  const safe = Math.round(minutes);
  if (safe <= 0) return 'Starting now';
  if (safe < 60) return `Starts in ${safe} min`;
  return `Starts in ${formatDuration(safe)}`;
}

export function formatOverdueBy(minutes: number): string {
  return `Overdue by ${formatDuration(Math.max(1, Math.round(minutes)))}`;
}
