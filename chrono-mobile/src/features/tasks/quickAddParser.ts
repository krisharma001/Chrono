/**
 * Quick Add parser (deterministic, on-device).
 * Spec: docs/10-task-system.md ("Quick Add"), docs/15-ai-assistant.md
 *
 * Roadmap note: Milestone 6 requires Quick Add WITHOUT AI. This parser is the
 * deterministic baseline that also acts as the offline fallback once remote AI
 * parsing lands in Phase 5. It never invents details silently — anything it
 * cannot resolve is reported through `missing` so the UI can ask one question.
 */

import type { CategoryKey } from '@/design/tokens/colors';
import type { Priority, RepeatRule } from '@/types/tasks';
import { addDays, dateAtMinute, startOfDay } from '@/utils/dates/dates';

export type ParsedQuickAdd = {
  title: string;
  startAt: string | null;
  durationMinutes: number | null;
  priority: Priority | null;
  category: CategoryKey | null;
  repeat: RepeatRule;
  /** Details the user still needs to confirm. */
  missing: ('time' | 'date')[];
  /** Human-readable explanation of what was understood. */
  matchedTokens: string[];
};

const CATEGORY_KEYWORDS: Record<CategoryKey, string[]> = {
  work: ['work', 'office', 'client', 'email', 'report', 'presentation', 'deck', 'standup'],
  study: ['study', 'homework', 'assignment', 'revise', 'revision', 'exam', 'lecture', 'class', 'course'],
  health: ['doctor', 'dentist', 'medicine', 'therapy', 'appointment', 'health'],
  fitness: ['gym', 'run', 'running', 'workout', 'yoga', 'swim', 'cycle', 'walk', 'training'],
  personal: ['personal', 'chores', 'laundry', 'clean', 'call mom', 'call dad', 'birthday'],
  meetings: ['meeting', 'meet', '1:1', 'sync', 'interview', 'call with', 'catch up'],
  travel: ['flight', 'train', 'drive', 'commute', 'trip', 'airport', 'travel'],
  finance: ['budget', 'invoice', 'taxes', 'tax', 'bill', 'bills', 'finance', 'bank', 'expenses'],
  shopping: ['buy', 'shopping', 'groceries', 'grocery', 'order'],
  reading: ['read', 'reading', 'book', 'chapter', 'article'],
  entertainment: ['movie', 'show', 'game', 'concert', 'watch', 'series'],
};

const PRIORITY_KEYWORDS: { priority: Priority; patterns: RegExp }[] = [
  { priority: 'critical', patterns: /\b(urgent|asap|critical|emergency)\b/i },
  { priority: 'high', patterns: /\b(important|high priority|must|priority)\b/i },
  { priority: 'low', patterns: /\b(someday|whenever|low priority|optional)\b/i },
];

const WEEKDAYS: Record<string, number> = {
  sunday: 0,
  sun: 0,
  monday: 1,
  mon: 1,
  tuesday: 2,
  tue: 2,
  tues: 2,
  wednesday: 3,
  wed: 3,
  thursday: 4,
  thu: 4,
  thur: 4,
  thurs: 4,
  friday: 5,
  fri: 5,
  saturday: 6,
  sat: 6,
};

/** Named parts of day map to a representative start minute. */
const DAY_PARTS: Record<string, number> = {
  morning: 9 * 60,
  noon: 12 * 60,
  afternoon: 14 * 60,
  evening: 18 * 60,
  tonight: 20 * 60,
  night: 21 * 60,
};

function stripRange(input: string, match: string): string {
  return input.replace(match, ' ');
}

function cleanTitle(input: string): string {
  return input
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.!?])/g, '$1')
    .replace(/^[\s\-–,]+|[\s\-–,]+$/g, '')
    .replace(/\b(at|on|for|by|every|in)$/i, '')
    .trim();
}

function titleCaseFirst(input: string): string {
  if (input.length === 0) return input;
  return input.charAt(0).toUpperCase() + input.slice(1);
}

/**
 * Parses natural language like:
 *   "Study finance tonight for 90 min"
 *   "Gym tomorrow at 7"
 *   "Meeting with Alex Friday 4 PM"
 *   "Every weekday at 8 meditate"
 */
export function parseQuickAdd(rawInput: string, now: Date = new Date()): ParsedQuickAdd {
  let working = ` ${rawInput.trim()} `;
  const matched: string[] = [];

  let durationMinutes: number | null = null;
  let repeat: RepeatRule = { kind: 'none' };
  let priority: Priority | null = null;
  let category: CategoryKey | null = null;
  let day: Date | null = null;
  let minuteOfDay: number | null = null;

  // ---- Recurrence -------------------------------------------------------
  const repeatPatterns: { re: RegExp; rule: RepeatRule }[] = [
    { re: /\bevery day\b|\bdaily\b/i, rule: { kind: 'daily' } },
    { re: /\bevery weekday\b|\bweekdays\b/i, rule: { kind: 'weekdays' } },
    { re: /\bevery weekend\b|\bweekends\b/i, rule: { kind: 'weekends' } },
    { re: /\bevery week\b|\bweekly\b/i, rule: { kind: 'weekly' } },
    { re: /\bevery month\b|\bmonthly\b/i, rule: { kind: 'monthly' } },
  ];
  for (const { re, rule } of repeatPatterns) {
    const found = working.match(re);
    if (found) {
      repeat = rule;
      matched.push(found[0].trim());
      working = stripRange(working, found[0]);
      break;
    }
  }

  // ---- Duration ---------------------------------------------------------
  const durationHM = working.match(/\bfor\s+(\d{1,2})\s*(?:hours?|hrs?|h)\s*(\d{1,2})?\s*(?:minutes?|mins?|m)?\b/i);
  const durationHours = working.match(/\bfor\s+(\d{1,2}(?:\.\d)?)\s*(?:hours?|hrs?|h)\b/i);
  const durationMins = working.match(/\bfor\s+(\d{1,3})\s*(?:minutes?|mins?|m)\b/i);
  const bareHours = working.match(/\b(\d{1,2}(?:\.\d)?)\s*(?:hours?|hrs)\b/i);
  const bareMins = working.match(/\b(\d{1,3})\s*(?:minutes?|mins)\b/i);

  if (durationHM && durationHM[2]) {
    durationMinutes = Number(durationHM[1]) * 60 + Number(durationHM[2]);
    matched.push(durationHM[0].trim());
    working = stripRange(working, durationHM[0]);
  } else if (durationHours) {
    durationMinutes = Math.round(Number(durationHours[1]) * 60);
    matched.push(durationHours[0].trim());
    working = stripRange(working, durationHours[0]);
  } else if (durationMins) {
    durationMinutes = Number(durationMins[1]);
    matched.push(durationMins[0].trim());
    working = stripRange(working, durationMins[0]);
  } else if (bareHours) {
    durationMinutes = Math.round(Number(bareHours[1]) * 60);
    matched.push(bareHours[0].trim());
    working = stripRange(working, bareHours[0]);
  } else if (bareMins) {
    durationMinutes = Number(bareMins[1]);
    matched.push(bareMins[0].trim());
    working = stripRange(working, bareMins[0]);
  }

  // ---- Explicit clock time ---------------------------------------------
  const clock = working.match(/\b(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  const clock24 = working.match(/\bat\s+(\d{1,2})(?::(\d{2}))\b/);
  const clockLoose = working.match(/\bat\s+(\d{1,2})\b/);

  if (clock) {
    let hour = Number(clock[1]) % 12;
    if (clock[3]?.toLowerCase() === 'pm') hour += 12;
    minuteOfDay = hour * 60 + Number(clock[2] ?? 0);
    matched.push(clock[0].trim());
    working = stripRange(working, clock[0]);
  } else if (clock24) {
    minuteOfDay = Number(clock24[1]) * 60 + Number(clock24[2]);
    matched.push(clock24[0].trim());
    working = stripRange(working, clock24[0]);
  } else if (clockLoose) {
    const hour = Number(clockLoose[1]);
    // "at 7" means 7 AM only for early-morning-ish numbers; 1-6 reads as PM.
    const resolvedHour = hour >= 7 && hour <= 12 ? hour : hour + 12;
    minuteOfDay = (resolvedHour % 24) * 60;
    matched.push(clockLoose[0].trim());
    working = stripRange(working, clockLoose[0]);
  }

  // ---- Named day parts --------------------------------------------------
  for (const [name, minute] of Object.entries(DAY_PARTS)) {
    const re = new RegExp(`\\b(?:this |in the )?${name}\\b`, 'i');
    const found = working.match(re);
    if (!found) continue;

    if (minuteOfDay === null) minuteOfDay = minute;
    if (name === 'tonight' || name === 'night') day = day ?? startOfDay(now);
    matched.push(found[0].trim());
    working = stripRange(working, found[0]);
    break;
  }

  // ---- Dates ------------------------------------------------------------
  const today = working.match(/\btoday\b/i);
  const tomorrow = working.match(/\btomorrow\b|\btmrw\b/i);
  const nextWeek = working.match(/\bnext week\b/i);

  if (tomorrow) {
    day = addDays(startOfDay(now), 1);
    matched.push(tomorrow[0].trim());
    working = stripRange(working, tomorrow[0]);
  } else if (today) {
    day = startOfDay(now);
    matched.push(today[0].trim());
    working = stripRange(working, today[0]);
  } else if (nextWeek) {
    day = addDays(startOfDay(now), 7);
    matched.push(nextWeek[0].trim());
    working = stripRange(working, nextWeek[0]);
  } else {
    for (const [name, weekday] of Object.entries(WEEKDAYS)) {
      const re = new RegExp(`\\b(?:next\\s+|on\\s+)?${name}\\b`, 'i');
      const found = working.match(re);
      if (!found) continue;

      const current = startOfDay(now).getDay();
      let delta = (weekday - current + 7) % 7;
      if (delta === 0) delta = 7; // "Friday" on a Friday means next Friday.
      if (/next/i.test(found[0]) && delta < 7) delta += 0;
      day = addDays(startOfDay(now), delta);
      matched.push(found[0].trim());
      working = stripRange(working, found[0]);
      break;
    }
  }

  // ---- Priority ---------------------------------------------------------
  for (const { priority: level, patterns } of PRIORITY_KEYWORDS) {
    const found = working.match(patterns);
    if (found) {
      priority = level;
      matched.push(found[0].trim());
      working = stripRange(working, found[0]);
      break;
    }
  }

  // ---- Category (inferred from remaining words, never removed) ---------
  const lowerRemainder = working.toLowerCase();
  for (const [key, keywords] of Object.entries(CATEGORY_KEYWORDS) as [CategoryKey, string[]][]) {
    if (keywords.some((keyword) => lowerRemainder.includes(keyword))) {
      category = key;
      break;
    }
  }

  const title = titleCaseFirst(cleanTitle(working)) || titleCaseFirst(rawInput.trim());

  // ---- Resolve schedule -------------------------------------------------
  const missing: ParsedQuickAdd['missing'] = [];
  let startAt: string | null = null;

  if (day && minuteOfDay !== null) {
    startAt = dateAtMinute(day, minuteOfDay).toISOString();
  } else if (day && minuteOfDay === null) {
    missing.push('time');
  } else if (!day && minuteOfDay !== null) {
    // Time without a date means today, rolling to tomorrow if already passed.
    const candidate = dateAtMinute(startOfDay(now), minuteOfDay);
    const resolved = candidate.getTime() < now.getTime() ? addDays(candidate, 1) : candidate;
    startAt = resolved.toISOString();
  } else if (durationMinutes !== null) {
    // "Study for 2 hours" — Chrono must ask when to schedule it.
    missing.push('date', 'time');
  }

  return {
    title,
    startAt,
    durationMinutes,
    priority,
    category,
    repeat,
    missing,
    matchedTokens: matched,
  };
}

/** Follow-up question copy from docs/10-task-system.md ("Ambiguity Handling"). */
export function ambiguityPrompt(parsed: ParsedQuickAdd): string | null {
  if (parsed.missing.includes('date')) return 'When should Chrono schedule it?';
  if (parsed.missing.includes('time')) return 'Morning, afternoon, or evening?';
  return null;
}
