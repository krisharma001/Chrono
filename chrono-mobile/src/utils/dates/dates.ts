/**
 * Date and time utilities.
 * Spec: docs/09-today-screen.md, docs/11-calendar.md, docs/25-folder-structure.md
 *
 * Pure functions only — no React Native imports — so they stay unit-testable
 * (docs/28-testing.md requires careful date math coverage).
 */

export const MINUTES_PER_DAY = 24 * 60;

export function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function endOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(23, 59, 59, 999);
  return next;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60_000);
}

/** Local date key (YYYY-MM-DD). Never use toISOString here — it shifts to UTC. */
export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map((part) => Number(part));
  return new Date(year, (month ?? 1) - 1, day ?? 1, 0, 0, 0, 0);
}

export function isSameDay(a: Date, b: Date): boolean {
  return toDateKey(a) === toDateKey(b);
}

export function minutesSinceMidnight(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}

export function dateAtMinute(day: Date, minute: number): Date {
  const base = startOfDay(day);
  return addMinutes(base, minute);
}

export function snapMinutes(minute: number, interval: number): number {
  if (interval <= 0) return minute;
  return Math.round(minute / interval) * interval;
}

export function clampMinute(minute: number): number {
  return Math.max(0, Math.min(MINUTES_PER_DAY - 1, minute));
}

export function rangesOverlap(
  aStart: number,
  aDuration: number,
  bStart: number,
  bDuration: number,
): boolean {
  const aEnd = aStart + aDuration;
  const bEnd = bStart + bDuration;
  return aStart < bEnd && bStart < aEnd;
}

/** 12/24-hour aware clock label with no leading zero in 12-hour mode. */
export function formatTime(date: Date, use24Hour = false): string {
  const hours = date.getHours();
  const minutes = `${date.getMinutes()}`.padStart(2, '0');

  if (use24Hour) {
    return `${`${hours}`.padStart(2, '0')}:${minutes}`;
  }

  const suffix = hours < 12 ? 'AM' : 'PM';
  const displayHour = hours % 12 === 0 ? 12 : hours % 12;
  return `${displayHour}:${minutes} ${suffix}`;
}

export function formatMinuteOfDay(minute: number, use24Hour = false): string {
  const safe = clampMinute(Math.round(minute));
  const base = new Date(2000, 0, 1, Math.floor(safe / 60), safe % 60);
  return formatTime(base, use24Hour);
}

/** Compact hour label for the timeline gutter, e.g. "7 AM" or "07". */
export function formatHourLabel(hour: number, use24Hour = false): string {
  if (use24Hour) return `${`${hour}`.padStart(2, '0')}`;
  const suffix = hour < 12 ? 'AM' : 'PM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour} ${suffix}`;
}

export function formatTimeRange(
  startMinute: number,
  durationMinutes: number,
  use24Hour = false,
): string {
  const end = startMinute + durationMinutes;
  return `${formatMinuteOfDay(startMinute, use24Hour)} – ${formatMinuteOfDay(end, use24Hour)}`;
}

export const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export function formatFullDate(date: Date): string {
  return `${WEEKDAY_NAMES[date.getDay()]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()}`;
}

export function formatShortDate(date: Date): string {
  return `${MONTH_NAMES[date.getMonth()]?.slice(0, 3)} ${date.getDate()}`;
}

/** "Today" / "Tomorrow" / "Yesterday" / weekday name. */
export function relativeDayLabel(date: Date, now: Date): string {
  const diff = Math.round(
    (startOfDay(date).getTime() - startOfDay(now).getTime()) / (24 * 60 * 60 * 1000),
  );
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff > 1 && diff < 7) return WEEKDAY_NAMES[date.getDay()] ?? formatShortDate(date);
  return formatShortDate(date);
}

/** Greeting windows from docs/09-today-screen.md ("Greeting Rules"). */
export function greetingForDate(date: Date): string {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 23) return 'Good Evening';
  return 'Good Night';
}

export function startOfWeek(date: Date, weekStartsOn = 0): Date {
  const start = startOfDay(date);
  const diff = (start.getDay() - weekStartsOn + 7) % 7;
  return addDays(start, -diff);
}

export function daysInMonth(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
}
