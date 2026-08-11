# Calendar

## Purpose

The Calendar is Chrono's broad time-navigation surface. It lets users zoom out from Today, inspect future and past schedules, move tasks across dates, manage calendar sources, identify overloaded periods, and understand how commitments fit across days, weeks, months, and years.

The Calendar must not feel like a separate product from Today. It should be a different visualization of the same schedule model.

The user should feel:

- I can see time at the right scale.
- I can move work without losing context.
- I understand fixed commitments and flexible tasks.
- I can plan beyond today without switching mental models.

## Calendar Thesis

Calendar is not a database of events. Calendar is time zoom.

Chrono's calendar views should feel like moving closer to or farther from the same underlying schedule:

```text
Agenda
  ↓
Day
  ↓
Three-Day
  ↓
Week
  ↓
Month
  ↓
Year
```

The view changes, but the data does not. Tasks, events, routines, reminders, focus sessions, breaks, and free time remain part of one shared schedule model.

## Relationship To Today

Today is optimized for acting on the current day.

Calendar is optimized for navigating time across a wider range.

Shared behavior:

- Same scheduled task data.
- Same calendar events.
- Same conflict rules.
- Same category and calendar source accents.
- Same task editor.
- Same AI scheduling model.
- Same completion behavior.
- Same offline and sync model.

Calendar-specific behavior:

- Multi-day navigation.
- View scale changes.
- Calendar source management.
- Date range filtering.
- Long-range overload visibility.
- Dragging between days.
- Month and year pattern recognition.

## Supported Views

Chrono Calendar supports:

- Agenda.
- Day.
- Three-Day.
- Week.
- Month.
- Year.

V1 may implement a smaller subset first, but the product specification should preserve the complete model.

## Calendar Screen Anatomy

Default structure:

```text
Safe Area
  ↓
Floating Header
  ↓
View Selector
  ↓
Date Navigation
  ↓
Calendar Content
  ↓
Floating Action Button
  ↓
Floating Bottom Navigation
```

Calendar should preserve safe areas and avoid hiding bottom content beneath floating navigation.

## Floating Header

The Calendar header should provide orientation and controls.

Header contents:

- Current period label.
- Today button.
- Search.
- Filter.
- Calendar source control.
- More menu where needed.

Period label examples:

```text
August 2026
Tuesday, August 4
Aug 4-10
2026
```

Tapping the period label should open an appropriate date picker.

## View Selector

The view selector lets users move between Calendar scales.

Options:

```text
Agenda
Day
3-Day
Week
Month
Year
```

The selector should be compact, reachable, and visually calm. It may use a segmented glass control or an adaptive menu on smaller screens.

Changing views should preserve temporal context.

Example:

- User views August 4 in Day.
- User switches to Week.
- Calendar shows the week containing August 4 and keeps August 4 visually highlighted.

## Date Navigation

Date navigation methods:

- Swipe horizontally.
- Tap Today.
- Tap date strip.
- Open date picker.
- Pinch to zoom scale.
- Search result jump.
- Deep link.

Swipe behavior depends on view:

- Day: previous or next day.
- Three-Day: previous or next three-day range, or continuous day paging depending on final interaction design.
- Week: previous or next week.
- Month: previous or next month.
- Year: previous or next year.

The Today button should return to the current date in the current view when possible.

## Agenda View

Agenda is a chronological list-like view of scheduled items across one or more days.

### Purpose

Agenda helps users scan upcoming commitments without reading a grid.

### Content

Agenda shows:

- Day headers.
- Scheduled tasks.
- Events.
- Routines.
- Reminders.
- Free time summaries.
- Overdue items where relevant.
- AI suggestions where useful.

### Behavior

Agenda supports:

- Infinite vertical scroll by date.
- Tap item to edit.
- Swipe task for quick actions.
- Complete tasks.
- Start focus.
- Add item to date.
- Jump to today.

Agenda should be calmer and more compact than Today. Today is for active execution; Agenda is for broader scanning.

## Day View

Day View shows a full day schedule with a time grid.

### Purpose

Day View is the most precise calendar planning surface.

### Content

Day View shows:

- Hour grid.
- Current time indicator if viewing today.
- Scheduled tasks.
- Calendar events.
- Free time.
- All-day events.
- Overdue section if relevant.
- Conflict indicators.

### Interactions

Day View supports:

- Drag to reschedule.
- Resize to change duration.
- Tap empty time to create.
- Drag over empty time to create time range.
- Multi-select where supported.
- Pinch to zoom timeline density.

### Current Time

If viewing today, current time indicator behaves consistently with Today.

If viewing another date, current time indicator should not appear. Instead, selected time or date context may be shown.

## Three-Day View

Three-Day View shows yesterday, today, tomorrow, or a selected three-day range.

### Purpose

Three-Day View helps users understand short-range flow without the density of Week View.

### Content

Each day appears as a column:

- Day label.
- Date.
- Scheduled items.
- Free time regions.
- Conflict markers.

### Behavior

Users can:

- Drag tasks between days.
- Compare workload.
- Move unfinished work.
- Identify open windows.
- Switch to Day View by tapping a column header.

Three-Day View is especially useful for recovery planning:

- What slipped from yesterday?
- What matters today?
- What should move to tomorrow?

## Week View

Week View shows seven days.

### Purpose

Week View helps users understand workload distribution and plan ahead.

### Content

Week View shows:

- Day columns.
- Hour rows or compressed time bands.
- All-day items.
- Task and event blocks.
- Category/source accents.
- Overload indicators.
- Completion summaries.

### Density Levels

Week View should support density adaptation:

- Compact: fewer labels, more pattern visibility.
- Comfortable: default.
- Detailed: more item labels and time precision.

Pinch and settings may control density.

### Behavior

Users can:

- Drag tasks between days.
- Tap a day to open Day View.
- Tap an item to edit.
- Filter by calendar source or category.
- See overloaded days.
- Ask AI to rebalance the week.

## Month View

Month View shows a calendar month as a pattern of days.

### Purpose

Month View helps users understand deadlines, busy periods, routines, and overall load.

It should not attempt to show every task title. Month cells are too small for full schedule detail.

### Day Tile Content

Each day tile may show:

- Day number.
- Today marker.
- Completion ring.
- Task/event dots.
- Overload badge.
- AI warning badge.
- Selected state.

### Behavior

Tap day:

- Opens Day or Agenda for that date.

Long press day:

- Opens quick actions:
  - Add task.
  - Add event.
  - Plan day.

Month navigation:

- Swipe between months.
- Tap period label to open date picker.

### Overload Visualization

Overloaded days should be visible through:

- Badge.
- Ring intensity.
- Pattern density.
- Non-color cue.

Avoid making Month View visually noisy.

## Year View

Year View shows twelve months.

### Purpose

Year View gives long-range orientation.

It is not for daily editing. It is for seeing patterns.

### Content

Year View may show:

- Month cards.
- Busy periods.
- Completion trends.
- Streak indicators where appropriate.
- Major deadlines.
- Travel or holiday blocks where connected.

### Behavior

Tap month:

- Opens Month View.

Swipe:

- Previous or next year.

Year View should be lightweight and fast.

## All-Day Events

All-day events appear separately from timed items.

Placement:

- Above timed grid in Day, Three-Day, and Week.
- Inside day tile summary in Month.

All-day events may include:

- Holidays.
- Birthdays.
- Travel days.
- Multi-day events.
- Deadlines if represented as all-day.

All-day area should be horizontally scrollable or collapsible if crowded.

## Multi-Day Events

Multi-day events should appear as connected capsules across days.

Behavior:

- Start and end days have rounded ends.
- Intermediate days show continuation.
- Tap opens details.
- Editing respects source permissions.

Multi-day events should not be confused with long tasks unless task type is explicit.

## Calendar Sources

Calendar sources represent event origins.

Examples:

- Chrono.
- Apple Calendar.
- Google Calendar.
- Work.
- University.
- Family.
- Holidays.

Each source has:

- Name.
- Color.
- Visibility toggle.
- Sync status.
- Permission level.
- Provider.

Calendar source controls should be accessible from Calendar header and Settings.

## Filters

Calendar filters may include:

- Category.
- Priority.
- Calendar source.
- Item type.
- Completion state.
- AI-generated or user-created.
- Focus sessions.

Filters should update results immediately.

Active filters must be visible. The user should never wonder why items are missing.

## Search

Calendar search supports:

- Task titles.
- Event titles.
- Notes.
- Locations.
- Categories.
- Tags.
- People if available from calendar data.

Selecting a result should animate to the relevant date and item where possible.

## Free Time In Calendar

Calendar should show free time at appropriate scales.

Day View:

- Show explicit free time blocks.

Three-Day and Week:

- Show open windows or availability shading.

Month:

- Show availability density or overload state rather than individual free blocks.

AI may suggest:

```text
You have 90 minutes open Thursday morning.
```

Free time should support creation:

- Add task here.
- Start focus.
- Protect as break.
- Ask AI what fits.

## Drag And Drop

Calendar drag and drop should be consistent with Today.

Drag start:

- Long press.
- Card lifts.
- Haptic feedback.
- Time grid clarifies.

During drag:

- Destination time/date preview.
- Conflict preview.
- Snap interval.
- Calendar source constraints.

Drop:

- Updates schedule.
- Shows undo.
- Syncs or marks pending sync.

Dragging between days should preserve duration unless the user changes it.

## Resize

Resizable items:

- Chrono tasks.
- Chrono events.
- Editable imported events where provider allows.
- Focus sessions where planned.

Resize controls:

- Top handle adjusts start.
- Bottom handle adjusts end.
- Duration preview updates live.

Snap interval should adapt to zoom level.

## Creating From Calendar

Users can create items from Calendar context.

Methods:

- Tap empty time.
- Double tap empty time.
- Drag over empty time range.
- Floating action button.
- Long press day tile.

Context should prefill:

- Date.
- Start time.
- End time if selected.
- View source.

Creation options:

- Task.
- Event.
- Routine.
- Reminder.
- Focus Session.

## Conflict Detection

Calendar should make conflicts easier to see across time.

Conflict types:

- Task overlaps event.
- Task overlaps task.
- Travel time overlap.
- Overloaded day.
- Read-only calendar conflict.
- Focus session conflict.

Visual treatment:

- Amber outline or marker.
- Conflict chip.
- Non-color cue.
- Explanation on tap.

Calendar should allow a user to resolve conflicts without leaving the view when possible.

## AI Calendar Suggestions

AI suggestions in Calendar should focus on schedule structure.

Examples:

```text
Tuesday is overloaded. Move one flexible task to Wednesday?
```

```text
You have no break between 1 PM and 5 PM.
```

```text
Thursday morning is your best open window for deep work.
```

Actions:

- Preview change.
- Apply.
- Dismiss.
- Explain.

AI should not modify calendar sources without permission.

## Weather And Travel Context

Weather and travel are optional context layers.

Weather may inform:

- Outdoor routines.
- Commute planning.
- Running or walking suggestions.

Travel time may inform:

- Conflict detection.
- Reminder timing.
- Schedule realism.

Location access must be requested contextually.

Weather and travel should not clutter Calendar by default.

## Read-Only Events

Imported events may be read-only.

Read-only events should:

- Display source.
- Disable unavailable edit controls.
- Explain restrictions.
- Still affect AI scheduling.
- Still create conflict warnings.

If user tries to drag read-only event:

```text
This event cannot be edited from Chrono.
```

Actions:

- Open in source calendar if supported.
- Hide source.

## Offline Behavior

Calendar should remain useful offline.

Offline allowed:

- View cached calendar data.
- Create Chrono tasks.
- Edit Chrono-created tasks.
- Reschedule local tasks.
- Complete tasks.

Offline limited:

- External calendar sync.
- AI suggestions.
- Provider event edits.
- Fresh weather or travel estimates.

Calendar should show:

```text
Offline. Calendar changes will sync later.
```

Only when relevant.

## Sync States

Calendar source sync states:

- Synced.
- Syncing.
- Failed.
- Permission expired.
- Read-only.
- Hidden.

If sync fails:

```text
Work calendar could not sync.
```

Actions:

- Retry.
- Manage Source.

Sync errors should be source-specific where possible.

## Empty States

No items for day:

```text
Nothing scheduled.
```

Actions:

- Add Task.
- Add Event.
- Plan This Day.

No connected calendars:

```text
Connect a calendar to plan around existing events.
```

Actions:

- Connect Calendar.
- Continue Manually.

Filtered empty:

```text
No items match these filters.
```

Action:

- Clear Filters.

## Accessibility

Calendar must support:

- VoiceOver.
- Dynamic Type.
- Keyboard navigation on iPad.
- Non-drag alternatives.
- Non-color conflict indicators.
- Reduce Motion.
- Reduce Transparency.

Day tile VoiceOver example:

```text
Tuesday, August 4. Six scheduled items. Two completed. One conflict.
```

Event VoiceOver example:

```text
Event. Economics class. 9 AM to 10:15 AM. University calendar.
```

Free time example:

```text
Free time. 45 minutes available from 3 PM to 3:45 PM. Double tap to add.
```

Keyboard navigation should support moving between days and opening selected items on iPad.

## Motion

Calendar motion should communicate scale and continuity.

Motion patterns:

- Day to Week: cards move into columns.
- Week to Month: detail collapses into day summaries.
- Month to Year: month compresses into card.
- Month tile tap: day expands into detailed view.
- Drag: card lifts and follows finger.
- Resize: card stretches with live duration.

Reduce Motion should replace large morphs with simpler fades or slides.

## Performance

Calendar must handle large schedules.

Targets:

- Smooth scrolling.
- Lazy loading distant date ranges.
- Fast view switching.
- Efficient month/year rendering.
- Drag and resize without jank.
- Cached data available quickly.

Calendar should avoid rendering years of detailed task cards at once.

## Calendar Review Checklist

Use this checklist when evaluating Calendar:

- Does Calendar show the same schedule model as Today?
- Does each view preserve temporal context?
- Can users change time directly?
- Are calendar sources clear?
- Are read-only events handled honestly?
- Are conflicts visible and recoverable?
- Is free time visible at the right scales?
- Does AI suggest structure rather than noise?
- Does the view work offline with cached data?
- Are gestures accessible through alternatives?
- Does Month avoid overcrowding?
- Does Year show patterns rather than details?

## Decision Summary

Chrono Calendar should:

- Act as time zoom, not a separate calendar silo.
- Support Agenda, Day, Three-Day, Week, Month, and Year.
- Share the same task and event model as Today.
- Support drag, resize, creation, filters, source management, search, and conflict resolution.
- Show free time and overload at appropriate scales.
- Respect external calendar permissions.
- Keep AI suggestions explainable and reversible.
- Remain accessible, offline-aware, sync-aware, and performant.

