# Task System

## Purpose

This document defines Chrono's task system. Tasks are the primary unit of intentional work in Chrono, but they are not isolated list items. They are objects that can be captured, scheduled, rescheduled, completed, repeated, decomposed, focused on, analyzed, and connected to the user's time.

The task system must support two opposing needs:

- Simple capture must be extremely fast.
- Advanced task management must be deep enough for real daily planning.

Chrono should make a basic task effortless while still supporting duration, scheduling, recurrence, subtasks, notes, attachments, priority, category, location, reminders, AI assistance, and focus sessions.

## Task System Thesis

Creating a task should not interrupt the user's flow.

The fastest path should take less than 5 seconds:

```text
Gym tomorrow at 7
```

At the same time, a task can become a rich planning object when needed:

```text
Finance presentation
  Due Friday
  2 hours total
  Work category
  High priority
  4 subtasks
  Notes
  Attachments
  AI-suggested schedule
```

Chrono must support both without forcing every user through the advanced path.

## Task Object

A task is an actionable item the user intends to complete.

Product-level fields:

```text
Task
  id
  title
  description
  status
  schedule state
  start time
  end time
  duration
  deadline
  priority
  category
  tags
  repeat rule
  subtasks
  notes
  attachments
  location
  reminders
  focus sessions
  AI metadata
  created time
  updated time
  completed time
  deleted time
```

Exact database and API fields will be specified later. This document defines product behavior.

## Task Statuses

Task statuses:

- Inbox.
- Scheduled.
- Active.
- Completed.
- Overdue.
- Skipped.
- Canceled.
- Deleted.
- Pending sync.
- Sync conflicted.

### Inbox

Task has no scheduled start time. It may still have a deadline, duration estimate, priority, category, notes, or subtasks.

### Scheduled

Task has a planned time range or at least a start time and duration.

### Active

Task is currently happening according to time, focus state, or user selection.

### Completed

User has marked task complete or completed it through focus flow.

### Overdue

Task's planned time or deadline has passed and it is not complete.

### Skipped

User intentionally chose not to do the task for this occurrence.

### Canceled

Task is no longer needed but may remain in history.

### Deleted

Task has been removed. Deletion may be soft internally for undo, sync, and audit behavior.

## Task Types

Chrono primarily has one task object with variants rather than many unrelated task systems.

Task variants:

- Simple task.
- Scheduled task.
- Deadline task.
- Recurring task.
- Routine-generated task.
- Focus-linked task.
- AI-generated draft task.
- Imported reminder task.

Variants should share core behavior unless explicitly documented otherwise.

## Creation Entry Points

Users can create tasks from:

- Floating action button.
- Quick Add.
- Today empty state.
- Timeline empty slot.
- Free time block.
- Calendar selected range.
- Inbox.
- AI Planner.
- Widget.
- Siri Shortcut.
- Apple Watch where supported.
- Share sheet in future.

Every entry point should ultimately create the same task object. The entry context may prefill fields.

Examples:

- Creating from a free time block prefills date, start time, and possible duration.
- Creating from Calendar selected range prefills date, start, and end.
- Creating from Siri may use natural language parse.
- Creating from AI proposal marks the task as AI-suggested until accepted.

## Quick Add

Quick Add is the fastest creation path.

### Input Behavior

Placeholder:

```text
What do you need to do?
```

Supported examples:

```text
Gym tomorrow at 7
Math assignment for 2 hours
Meeting with Alex Friday 4 PM
Study finance tonight
Call mom after work
Read Atomic Habits for 30 min
Finish presentation before Monday
Every weekday at 8 meditate
```

### Parsed Fields

Chrono should extract:

- Title.
- Date.
- Time.
- Duration.
- Deadline.
- Category.
- Priority if implied.
- Location if present.
- Recurrence if present.

### Ambiguity Handling

Ask for only the missing detail.

Input:

```text
Gym tomorrow
```

Response:

```text
Morning, afternoon, or evening?
```

Input:

```text
Study for 2 hours
```

Response:

```text
When should Chrono schedule it?
```

Options:

- Today.
- Tomorrow.
- Find time.
- Add to Inbox.

### Success Behavior

After creation:

- Task animates into timeline if scheduled.
- Task appears in Inbox if unscheduled.
- Confirmation toast appears.
- Undo remains briefly available.
- Haptic feedback confirms creation.

Example toast:

```text
Added to Tomorrow, 7:00 PM.
```

## Task Editor

The Task Editor is the full task creation and editing surface.

### Presentation

The editor should open as a bottom sheet.

Modes:

- Compact.
- Expanded.
- Full-height.

Compact mode supports common fields. Expanded mode supports advanced details.

The editor should be reachable without losing the originating context.

### Header

Header contains:

- Close.
- Title:
  - New Task.
  - Edit Task.
- Save or done state if manual save is used.
- Overflow menu where needed.

If autosave is enabled, show subtle save status:

```text
Saving...
Saved
Offline. Will sync later.
```

### Required Field

Only title is required for a basic task.

Tasks without schedule go to Inbox.

Tasks without duration may use AI estimate, default duration, or no duration depending on context.

### Title Field

The title field should be prominent.

Requirements:

- Multi-line up to a practical limit.
- Clear placeholder:

```text
What needs to be done?
```

- Supports pasted text.
- Avoids aggressive autocorrection for names and technical terms.

### Description And Notes

Tasks may include notes or description.

Supported content:

- Plain text.
- Bullet lists.
- Checklists.
- Links.
- Lightweight Markdown-style input if implementation supports it.

Notes should not turn Chrono into a document editor. They support execution.

## Date And Time

Task scheduling fields:

- Date.
- Start time.
- End time.
- Duration.
- Deadline where distinct.

### Date Selection

Date controls should support:

- Today.
- Tomorrow.
- This week.
- Calendar picker.
- Natural language parse.

### Time Selection

Time controls should support:

- Common suggestions.
- Manual entry.
- Wheel picker where native.
- Inline picker when possible.

### Duration Selection

Common duration presets:

```text
15 min
30 min
45 min
1 hr
90 min
2 hr
Custom
```

Duration can also be set by resizing the card on Today or Calendar.

### Deadline

Deadline is distinct from scheduled time.

Example:

```text
Assignment due Friday
Scheduled Wednesday 3-5 PM
```

Chrono should use deadlines to influence AI scheduling, reminders, and risk warnings.

## Category

Every task may have a category.

Default categories are defined in the information architecture.

Category picker should show:

- Icon.
- Name.
- Color accent.

Users can:

- Select category.
- Create new category.
- Edit category later.

Category should help recognition and scheduling, but task creation should not be blocked if category is missing.

## Priority

Priority levels:

- Low.
- Medium.
- High.
- Critical.

Priority affects:

- AI scheduling.
- Reminder timing.
- Visual emphasis.
- Conflict recommendations.
- Insights.

Priority must not rely only on color.

Default priority should be Medium or unset depending on final implementation choice. Critical should be used sparingly.

## Recurrence

Tasks may repeat.

Supported recurrence:

- Daily.
- Weekdays.
- Weekends.
- Weekly.
- Bi-weekly.
- Monthly.
- Yearly.
- Every X days.
- Every X weeks.
- Every X months.
- Custom rule.

End conditions:

- Never.
- On date.
- After occurrences.

### Editing Recurring Tasks

When editing a recurring task, Chrono must ask scope:

- This occurrence.
- This and future occurrences.
- Entire series.

This applies to:

- Time changes.
- Duration changes.
- Category changes.
- Deletion.
- Completion behavior where relevant.

## Subtasks

Subtasks break work into smaller actions.

Subtask fields:

- Title.
- Completion state.
- Order.

Optional later:

- Estimate.
- Assignee is out of scope for v1 personal planning.

### Behavior

Users can:

- Add subtask.
- Complete subtask.
- Reorder subtasks.
- Delete subtask.
- Convert subtask to task where useful.

If all subtasks are complete, Chrono may offer to complete parent task based on user preference.

AI may suggest subtasks for large tasks.

Example:

```text
Prepare finance presentation
  Research data
  Draft slides
  Review charts
  Practice delivery
```

## Attachments

Attachments may include:

- Files.
- Photos.
- URLs.
- Voice notes.

Attachments appear as compact preview cards.

Attachment upload or sync failure should not block task saving unless attachment is essential.

## Location

Location may be attached to a task.

Uses:

- Arrival reminders.
- Travel time.
- Conflict detection.
- AI scheduling.

Location permission should be requested contextually.

If denied, task still saves without location-based behavior.

## Reminders

Tasks may have reminders.

Reminder types:

- At start time.
- Before start.
- At deadline.
- Location-based where allowed.
- Custom.

Default reminder behavior should respect user notification preferences.

If notifications are denied, reminder controls should show limited state and path to settings.

## AI Task Assistance

AI should support task creation and editing without dominating it.

AI capabilities:

- Parse Quick Add.
- Estimate duration.
- Suggest category.
- Suggest priority.
- Break into subtasks.
- Improve title.
- Find best time.
- Detect conflicts.
- Suggest recurrence.
- Move unfinished work.

AI suggestions should be explainable.

Example:

```text
I estimated 90 minutes because similar study tasks usually take you 1-2 hours.
```

If personal history is not available:

```text
This usually takes about 60-90 minutes.
```

AI should not change task details silently.

## Scheduling Suggestions

If a task has no time, Chrono may suggest slots.

Suggestion criteria:

- Calendar availability.
- Deadline.
- Priority.
- Estimated duration.
- User wake/sleep window.
- Work or school schedule.
- Focus preferences.
- Category preferences.
- Breaks.

Suggestion display:

```text
Best Time Today
3:30-4:30 PM
```

Secondary options:

- Later today.
- Tomorrow morning.
- Next free slot.
- Keep in Inbox.

## Conflict Handling

Task scheduling may create conflicts.

Conflict types:

- Time overlap.
- Travel overlap.
- Deadline risk.
- Overloaded day.
- External read-only event conflict.

Chrono should show conflict before or immediately after save.

Conflict options:

- Move this task.
- Move existing task if editable.
- Shorten this task.
- Schedule after.
- Split task.
- Ignore.

Ignore should be allowed for user agency but remain visible where appropriate.

## Completion

Completion should be fast and satisfying.

Completion entry points:

- Checkbox.
- Swipe.
- Task editor.
- Notification action.
- Widget.
- Apple Watch.
- Focus completion.

Completion behavior:

- Update status.
- Record completed time.
- Trigger success haptic.
- Move to Completed Today if on Today.
- Update Insights and focus relationships.
- Offer Undo.

Recurring completion completes the occurrence, not the entire series, unless explicitly selected.

## Deletion And Cancellation

Task deletion should be safe.

Ordinary task:

- Delete.
- Show Undo.

Recurring task:

- Delete this occurrence.
- Delete this and future.
- Delete entire series.

Task with focus history:

- Deletion should not erase historical focus record unless explicitly deleting history.

Task from read-only external source:

- Deletion may be unavailable or mapped to provider capability.

## Bulk Actions

Multi-select may support:

- Complete.
- Move.
- Reschedule.
- Assign category.
- Change priority.
- Delete.
- Archive or move to Inbox.

Bulk actions must show clear confirmation for destructive changes.

AI may assist with bulk rescheduling through a preview.

## Offline Behavior

Tasks must work offline.

Offline allowed:

- Create task.
- Edit Chrono-created task.
- Complete task.
- Delete task where safe.
- Reschedule task.
- Add notes and subtasks.

Offline limited:

- AI parsing and scheduling may be unavailable.
- Calendar conflict accuracy may be limited.
- External calendar edits may wait or fail depending on provider.

Pending sync should be visible but not noisy.

## Sync Conflict Behavior

If a task changes on another device, Chrono should avoid silent data loss.

Conflict message:

```text
This task changed on another device.
```

Actions:

- Review Changes.
- Keep Local.
- Use Latest.

For simple non-conflicting changes, Chrono may merge automatically.

## Accessibility

Task system must support:

- VoiceOver labels.
- Dynamic Type.
- Keyboard navigation on iPad.
- Non-drag scheduling alternatives.
- Non-color priority and conflict cues.
- Large touch targets.
- Clear error announcements.

Task card VoiceOver example:

```text
Task. Study finance. Today, 7 PM to 8:30 PM. High priority. Double tap to edit. Swipe up or down for actions.
```

Subtask example:

```text
Subtask. Draft slides. Not completed.
```

## Performance

Task actions must feel instant.

Targets:

- Quick Add opens immediately.
- Task creation uses optimistic update.
- Completion feedback begins instantly.
- Drag rescheduling remains smooth.
- Task editor opens under 300 ms.
- Large task histories do not slow Today.

## Task System Checklist

Use this checklist when evaluating task behavior:

- Can a simple task be captured in under 5 seconds?
- Can advanced details be added without cluttering the fast path?
- Can tasks exist unscheduled in Inbox?
- Can tasks be scheduled into time?
- Can duration and deadline be distinct?
- Are recurrence edits scoped safely?
- Are AI changes previewed?
- Are conflicts clear and recoverable?
- Does completion feel calm and reversible?
- Does offline task editing work?
- Are accessible alternatives available for gestures?

## Decision Summary

Chrono's task system must:

- Support fast natural language capture.
- Support deep task editing through a sheet.
- Treat scheduled tasks as time objects.
- Preserve Inbox for unscheduled work.
- Support duration, deadline, category, priority, recurrence, subtasks, notes, attachments, reminders, and location.
- Integrate AI as an assistant, not an authority.
- Make scheduling, rescheduling, completion, and recovery fast.
- Work offline with sync-aware states.
- Respect accessibility, privacy, and user control.

