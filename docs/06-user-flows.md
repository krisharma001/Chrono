# User Flows

## Purpose

This document defines the core user flows for Chrono. It translates the product vision, design principles, design system, information architecture, and navigation model into end-to-end journeys.

User flows describe what the user is trying to accomplish, what surfaces they touch, what the system does in response, what data changes, what alternate paths may occur, and what the user should understand at the end.

This document does not define every screen layout. Later documents define screen-level UI. This document defines the behavioral spine those screens must support.

## Flow Principles

All Chrono flows must follow these rules:

- The user should always understand what changed.
- Schedule changes should be reversible where practical.
- AI must preview meaningful changes before applying them.
- Fast paths should exist for common actions.
- Advanced paths should remain available without slowing simple actions.
- Permission denial should degrade functionality gracefully.
- Offline behavior should preserve core planning actions.
- Destructive actions should be confirmed or undoable.
- Gesture flows must have accessible alternatives.

## Flow 1: First Launch To Useful Plan

### Goal

A new user opens Chrono and reaches a useful initial Today screen.

### Entry Point

App launch after installation.

### Primary Path

1. User opens Chrono.
2. Welcome screen introduces Chrono as a calm AI planner centered on time.
3. User chooses Continue with Apple, Continue with Google, Continue with Email, or supported local exploration if available.
4. User completes authentication or chooses a permitted limited mode.
5. Onboarding begins.
6. Chrono asks for planning basics:
   - Wake time.
   - Sleep time.
   - Work or school schedule.
   - Preferred planning style.
   - Focus goals.
   - Category preferences.
   - AI comfort level.
7. Chrono explains calendar permission before the system prompt.
8. User grants or skips calendar access.
9. Chrono explains notification permission before the system prompt.
10. User grants or skips notification access.
11. Chrono imports calendar commitments where allowed.
12. Chrono creates a first useful Today view:
   - Calendar events if available.
   - Suggested free time blocks.
   - Empty task state if no tasks exist.
   - Prompt to add or plan the first task.
13. User lands on Today.

### Success State

The user sees a usable Today screen, not a blank product shell. Chrono has enough context to begin planning, and skipped permissions have clear later entry points.

### Alternate Paths

If authentication fails, show a recoverable error and allow retry.

If calendar access is denied, Today still works with Chrono-created tasks and explains that imported events can be connected later.

If notification access is denied, tasks can still be created and scheduled. Notification-dependent features show permission-limited states.

If the user skips setup, Chrono opens Today with default categories, Quick Add, and Plan My Day entry points.

### Data Changes

Chrono may create:

- User profile.
- Onboarding preferences.
- Default categories.
- Permission statuses.
- Calendar integration state.
- Notification preference defaults.

## Flow 2: Capture A Simple Task In Under Five Seconds

### Goal

The user quickly captures a task before forgetting it.

### Entry Points

- Floating action button.
- Quick Add bar.
- Widget quick add.
- Siri Shortcut.
- Search or command surface if supported.

### Primary Path

1. User taps the floating action button.
2. Quick Add appears.
3. User types:

```text
Gym tomorrow at 7
```

4. Chrono parses the text.
5. Chrono identifies:
   - Title: Gym.
   - Date: Tomorrow.
   - Time: 7 PM, unless user pattern or locale implies otherwise.
   - Type: Task.
   - Category: Fitness if confidence is sufficient.
6. Chrono shows a compact confirmation preview.
7. User confirms, or Chrono auto-adds after a short pause if that setting is enabled.
8. Task animates into the correct day or a confirmation toast appears.
9. Undo remains available briefly.

### Success State

The task is created with minimal effort and appears where the user expects.

### Alternate Paths

If time is ambiguous:

```text
Morning or evening?
```

The user chooses, and Chrono completes creation.

If no time is included:

```text
Add to Inbox or schedule it?
```

If AI parsing is unavailable, Chrono creates a simple Inbox task with the raw title and allows manual scheduling.

If offline, Chrono creates the task locally and marks it pending sync.

## Flow 3: Create A Detailed Task

### Goal

The user creates a task with schedule, duration, category, priority, notes, recurrence, subtasks, and optional attachments.

### Entry Points

- Floating action button.
- Quick Add advanced edit.
- Empty timeline slot.
- Calendar selected time range.
- AI proposal.
- Inbox item conversion.

### Primary Path

1. User chooses Task.
2. Task Editor opens as a bottom sheet.
3. User enters title.
4. User chooses date, time, and duration.
5. User selects category.
6. User sets priority if needed.
7. User adds notes, subtasks, recurrence, location, attachments, or reminders if needed.
8. Chrono detects conflicts in the chosen time.
9. If no conflict exists, the task is saved.
10. Task appears in relevant timeline and calendar views.

### Success State

The task exists in the schedule or Inbox with enough structure to guide action.

### Alternate Paths

If the chosen time conflicts with another item, Chrono displays non-blocking conflict options:

- Move existing item.
- Schedule after.
- Shorten this task.
- Ignore conflict.

If the user closes the editor with unsaved changes, Chrono either autosaves a draft or asks whether to discard.

If recurrence is selected, later edits must distinguish this occurrence, this and future occurrences, or the entire series.

## Flow 4: Schedule An Inbox Task

### Goal

The user turns an unscheduled task into a scheduled timeline item.

### Entry Points

- Inbox section.
- Today AI summary.
- Calendar.
- Search result.
- Task editor.

### Primary Path

1. User opens an Inbox item.
2. Task Editor shows that the item is unscheduled.
3. User taps Schedule.
4. Chrono shows suggested time slots based on availability.
5. User chooses a slot or manually selects time.
6. Chrono assigns start time, end time, and duration.
7. Task moves out of Inbox and into the schedule.

### Success State

The task now occupies time and is visible in Today and Calendar.

### Alternate Paths

If the task has no duration, Chrono suggests one and allows editing.

If no good slot exists today, Chrono suggests tomorrow or a later date.

If the user asks AI to schedule multiple Inbox items, Chrono creates a proposal preview before applying.

## Flow 5: Drag A Task To Reschedule

### Goal

The user changes a task's time through direct manipulation.

### Entry Points

- Today timeline.
- Calendar day view.
- Calendar week view.

### Primary Path

1. User long presses a task card.
2. Card lifts with haptic feedback.
3. Nearby items subtly respond.
4. User drags the card to a new time.
5. Destination time preview appears.
6. If destination is free, drop target shows valid state.
7. User releases.
8. Chrono updates the task time.
9. Card settles into position.
10. Undo appears.

### Alternate Paths

If the destination conflicts, Chrono shows conflict state before release or immediately after release:

- Move conflicting item.
- Place after conflicting item.
- Shorten task.
- Ignore.

If the item is from a read-only calendar source, Chrono blocks dragging and explains why.

If offline, Chrono updates locally and marks pending sync.

### Accessibility Alternative

Task actions menu includes:

- Move earlier.
- Move later.
- Change time.
- Move to next free slot.
- Move to tomorrow.

## Flow 6: Resize A Task Duration

### Goal

The user changes how long a scheduled task will take.

### Primary Path

1. User drags the bottom resize handle of a task.
2. Duration preview updates live.
3. Timeline shows affected downstream items.
4. User releases.
5. Chrono updates end time and duration.
6. Undo appears.

### Alternate Paths

If resizing creates overlap, Chrono shows conflict options.

If the task has a fixed imported calendar source, resizing may be blocked or require provider permission.

If the duration becomes unusually short or long, Chrono may ask for confirmation or show a gentle warning.

## Flow 7: Complete A Task

### Goal

The user marks a task complete.

### Entry Points

- Task card checkbox.
- Swipe action.
- Task editor.
- Widget.
- Apple Watch.
- Notification action.
- Focus completion.

### Primary Path

1. User taps the completion control.
2. Checkbox morphs into completed state.
3. Task card compresses slightly.
4. Success haptic plays.
5. Task moves to Completed Today or remains in place briefly depending on context.
6. Undo appears.

### Alternate Paths

If the task has incomplete subtasks, Chrono may ask:

```text
Complete all subtasks too?
```

If the task is recurring, Chrono completes only the current occurrence unless the user chooses otherwise.

If completion comes from Focus, Chrono also closes or summarizes the focus session.

## Flow 8: Plan My Day With AI

### Goal

The user asks Chrono to generate or improve a daily plan.

### Entry Points

- Today empty state.
- Today AI summary.
- Floating action button.
- Inbox.
- Siri Shortcut.
- Onboarding completion.

### Primary Path

1. User taps Plan My Day.
2. Chrono gathers:
   - Existing calendar events.
   - Scheduled tasks.
   - Inbox tasks.
   - Deadlines.
   - Priorities.
   - Categories.
   - User preferences.
   - Focus goals.
   - Break preferences.
3. AI creates a proposal.
4. Proposal preview shows:
   - New scheduled items.
   - Moved items.
   - Unscheduled items.
   - Suggested breaks.
   - Conflicts resolved.
   - Reasoning summary.
5. User can Apply, Edit, Regenerate, or Cancel.
6. User applies proposal.
7. Chrono updates the schedule.
8. Undo is available.

### Alternate Paths

If AI is unavailable, Chrono offers manual planning from Inbox and free time blocks.

If the proposal is impossible due to too many tasks, Chrono explains capacity limits rather than forcing a bad schedule.

If permissions are missing, Chrono explains what cannot be considered, such as external calendar events.

## Flow 9: Resolve A Schedule Conflict

### Goal

The user resolves overlapping commitments.

### Entry Points

- Dragging a task into occupied time.
- AI daily summary.
- Calendar conflict badge.
- Task editor save.
- Notification warning.

### Primary Path

1. Chrono detects conflict.
2. Conflicting items receive amber treatment.
3. Conflict chip appears:

```text
2 Conflicts
```

4. User taps chip.
5. Conflict Resolver opens.
6. Chrono explains the overlap.
7. Chrono offers options:
   - Move one item.
   - Shorten task.
   - Schedule after.
   - Split task.
   - Ignore.
8. User chooses an option.
9. Chrono previews the change.
10. User applies.

### Alternate Paths

If one item is read-only, options exclude moving that item.

If travel time creates conflict, Chrono explains travel as the cause.

If user ignores conflict, the conflict remains visible but subdued.

## Flow 10: Start Focus From Current Task

### Goal

The user enters Focus mode from a scheduled task.

### Entry Points

- Current task card.
- Task editor.
- Focus tab.
- Widget.
- Live Activity.
- Siri Shortcut.
- Apple Watch.

### Primary Path

1. User taps Start Focus.
2. Current task card expands or transitions into Focus.
3. Navigation recedes.
4. Focus screen shows:
   - Task title.
   - Planned duration.
   - Timer.
   - Next scheduled item.
   - Ambient controls.
   - Session controls.
5. Timer starts or waits for explicit start depending on preference.
6. Live Activity begins where available.

### Alternate Paths

If the task has no duration, Chrono asks for timer mode or suggests a duration.

If the next calendar event begins soon, Chrono warns:

```text
You have 22 minutes before your next event.
```

If Live Activities permission is unavailable, focus still starts in app.

## Flow 11: End Focus And Handle Remaining Work

### Goal

The user ends a focus session and decides what happens to the task.

### Primary Path

1. Focus session ends.
2. Chrono shows a completion summary:
   - Time focused.
   - Task progress.
   - Interruptions if tracked.
   - Planned vs actual duration.
3. User chooses:
   - Complete task.
   - Keep task open.
   - Reschedule remaining work.
   - Add note.
4. Optional focus journal appears if enabled.
5. User returns to Today or Focus history.

### Alternate Paths

If the user ends early, Chrono should not assume completion.

If the user exceeds planned duration and overlaps another item, Chrono should offer recovery actions.

If offline, focus session is stored locally and synced later.

## Flow 12: Review The Week

### Goal

The user understands patterns from the week and improves future planning.

### Primary Path

1. User opens Weekly Review.
2. Chrono summarizes:
   - Planned time.
   - Completed tasks.
   - Focus time.
   - Category distribution.
   - Slipped tasks.
   - Best focus windows.
   - Planning accuracy.
3. AI provides a few observations if enabled.
4. User can apply planning improvements:
   - Adjust routine.
   - Protect focus block.
   - Move recurring task.
   - Reduce overload.
5. User accepts or dismisses suggestions.

### Alternate Paths

If there is not enough data, show a lightweight review and explain what Chrono will learn over time.

If AI is disabled, provide deterministic summaries without AI language.

## Flow 13: Connect A Calendar

### Goal

The user connects an external calendar so Chrono can plan around existing events.

### Primary Path

1. Chrono explains why calendar access helps.
2. User chooses provider.
3. System or provider permission flow begins.
4. User grants access.
5. Chrono imports visible calendars.
6. User chooses which sources to show.
7. Calendar events appear in Today and Calendar.

### Alternate Paths

If permission is denied, Chrono shows reduced functionality and a path to reconnect.

If sync fails, show source-level error and retry.

If a calendar is read-only, editing controls are disabled or adapted.

## Flow 14: Configure Notifications

### Goal

The user chooses how Chrono should notify them.

### Primary Path

1. Chrono explains notification value.
2. User grants system permission.
3. User chooses notification categories:
   - Upcoming tasks.
   - Daily summary.
   - Focus reminders.
   - Weekly review.
   - AI suggestions.
4. User chooses quiet hours.
5. Chrono saves preferences.

### Alternate Paths

If permission is denied, settings show disabled notification controls and a path to system settings.

If Focus mode is active, non-essential Chrono notifications are suppressed according to preferences.

## Flow 15: Recover From A Disrupted Day

### Goal

The user has fallen behind and wants Chrono to help repair the remaining plan.

### Primary Path

1. Chrono detects overdue or slipped tasks.
2. Today summary shows a calm recovery prompt:

```text
Three tasks need attention. Replan the rest of today?
```

3. User taps Replan.
4. Chrono proposes:
   - Move low-priority tasks.
   - Shorten flexible tasks.
   - Schedule remaining work.
   - Preserve fixed events.
5. User reviews preview.
6. User applies changes.

### Alternate Paths

If there is no realistic capacity, Chrono should say:

```text
There is not enough time left today for all remaining tasks.
```

Then offer:

- Move some tasks to tomorrow.
- Keep only critical tasks.
- Open Inbox.

## Flow 16: Delete Or Cancel A Task

### Goal

The user removes a task from the plan.

### Primary Path

1. User chooses Delete.
2. If the task is ordinary and non-recurring, Chrono deletes or soft-deletes it and shows Undo.
3. If recurring, Chrono asks:
   - This occurrence.
   - This and future.
   - Entire series.
4. User confirms.
5. Timeline updates.

### Alternate Paths

If the task belongs to a read-only source, deletion may be unavailable.

If deleting affects a focus history relationship, history remains intact but task status changes.

## Flow 17: Change Appearance

### Goal

The user changes Chrono's visual behavior.

### Primary Path

1. User opens Settings.
2. User selects Appearance.
3. User chooses:
   - System.
   - Light.
   - Dark.
   - Focus scene preferences.
   - Transparency preference if provided.
4. Preview updates.
5. Setting saves immediately.

### Alternate Paths

If Reduce Transparency or Reduce Motion is enabled at the system level, Chrono respects it regardless of aesthetic preference.

## Flow 18: Export Or Delete Data

### Goal

The user controls personal data.

### Export Path

1. User opens Data settings.
2. User chooses Export.
3. Chrono explains export contents.
4. User confirms.
5. Export is prepared.
6. User receives file or link depending on future implementation.

### Deletion Path

1. User opens Data or Account settings.
2. User chooses Delete Account or Delete Data.
3. Chrono explains consequences.
4. User confirms with an explicit step.
5. Chrono performs deletion according to policy.

## Cross-Flow Requirements

### Undo

Undo should be available after:

- Task creation.
- Task completion.
- Task deletion where feasible.
- Drag rescheduling.
- Duration changes.
- AI schedule application.
- Bulk changes.

Undo does not replace confirmation for irreversible actions such as account deletion.

### Offline

Offline should support:

- Viewing cached schedule.
- Creating tasks.
- Editing Chrono-created tasks.
- Completing tasks.
- Starting local focus sessions where possible.
- Viewing cached settings.

Offline may limit:

- AI planning.
- Calendar sync.
- Cross-device updates.
- Some widgets or Live Activity updates.

### Accessibility

Every flow must provide:

- VoiceOver labels.
- Non-gesture alternatives.
- Clear focus order.
- Dynamic Type resilience.
- Reduce Motion alternatives.
- Error recovery.

### Privacy

Flows involving permissions, AI, notifications, location, health data, or external calendars must explain what data is used and why.

## Decision Summary

Chrono's core user flows are:

- First launch to useful plan.
- Fast task capture.
- Detailed task creation.
- Inbox scheduling.
- Drag rescheduling.
- Duration resizing.
- Task completion.
- AI day planning.
- Conflict resolution.
- Focus start.
- Focus completion.
- Weekly review.
- Calendar connection.
- Notification configuration.
- Disrupted day recovery.
- Task deletion.
- Appearance changes.
- Data export and deletion.

These flows define the behavioral contract that future screen, component, database, API, and state management documents must support.

