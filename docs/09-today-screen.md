# Today Screen

## Purpose

The Today screen is Chrono's primary destination and flagship experience. It is the first screen most returning users should see, the surface where the daily plan becomes tangible, and the place where tasks, events, routines, reminders, free time, current progress, and AI guidance come together.

Today must immediately answer:

- What am I doing now?
- What is coming next?
- How much free time do I have?
- What needs attention?
- What can I change?

The screen should feel calm, readable, and alive. It should never feel like a dense task list or a generic calendar agenda. It should feel like a native, tactile map of the day.

## Product Role

Today is the center of Chrono's daily loop:

```text
Capture
  ↓
Schedule
  ↓
Act
  ↓
Adjust
  ↓
Complete
  ↓
Reflect
```

The user may visit Today many times per day for short sessions. The screen must optimize for quick orientation and fast adjustment.

Today is not the full Calendar. It may show adjacent context and support date navigation, but its primary responsibility is the current day.

Today is not the full Inbox. It may surface unscheduled tasks when relevant, but its primary responsibility is scheduled time.

Today is not the full Insights dashboard. It may show a compact AI summary, but its primary responsibility is action.

## Core Questions

Every element on Today should help answer at least one of these questions:

1. What is happening now?
2. What is next?
3. Where is my time going?
4. Where is there free time?
5. What is overdue or at risk?
6. What can I do quickly?
7. What should Chrono help me adjust?

If an element does not answer one of these questions, it probably does not belong on Today.

## Screen Anatomy

Default Today structure:

```text
Safe Area
  ↓
Floating Header
  ↓
AI Summary Card
  ↓
Overdue Region if needed
  ↓
Timeline
    Hour Labels
    Current Time Indicator
    Scheduled Items
    Free Time Blocks
    AI Suggestions
    Completed Section
  ↓
Floating Action Button
  ↓
Floating Bottom Navigation
```

The timeline occupies the majority of the screen. Header and summary content should help orient the user, then get out of the way as the user scrolls.

## Default Launch Position

When the user opens Today, Chrono should scroll to a useful position.

Rules:

- If there is an active task, center or near-center the active task.
- If there is no active task but an upcoming item begins soon, show current time and next item.
- If the day has not started, show the first scheduled item and morning free time.
- If the day is complete, show summary and completed section.
- If Today is empty, show the empty state.

The screen should not always start at midnight. A planner that opens to irrelevant hours creates friction.

## Background

Today uses a calm layered background.

Light mode direction:

- Soft neutral base.
- Subtle depth.
- Minimal texture.
- No decorative blobs.
- No high-saturation gradients behind content.

Dark mode direction:

- Deep neutral base.
- Clear content separation.
- Avoid muddy low-contrast cards.

Background movement should be minimal. Today is a planning surface, not an immersive scene. Animated background effects may appear in Focus, not as a dominant Today pattern.

If Reduce Transparency is enabled, glass-heavy surfaces should become solid elevated surfaces.

## Floating Header

The floating header establishes day identity and access to top-level utilities.

### Contents

Left side:

- Greeting.
- User name where appropriate.
- Date.

Center or secondary area:

- Current day label where layout allows.
- Today button when viewing another date.

Right side:

- Search.
- Calendar/date picker.
- Profile or account entry.
- Optional overflow menu.

### Greeting Rules

Greeting changes by time of day:

```text
5 AM-12 PM     Good Morning
12 PM-5 PM     Good Afternoon
5 PM-11 PM     Good Evening
11 PM-5 AM     Good Night
```

If the user prefers a less personal tone, greeting may be simplified to the date.

### Header Scroll Behavior

At top:

- Full greeting visible.
- Date visible.
- Header has soft floating material.

After scrolling:

- Header compresses.
- Greeting may collapse into date.
- AI summary may collapse into a chip.
- Search and date controls remain accessible.

The transition should be smooth and preserve orientation.

## AI Summary Card

The AI Summary Card gives a concise overview of the day.

### Purpose

It should answer:

- How busy is today?
- What is the riskiest part of the schedule?
- What should I know before starting?
- Is there an obvious adjustment?

### Default Content

The card may include:

- Number of scheduled tasks.
- Number of events.
- Remaining planned time.
- Free time total.
- Busiest window.
- Upcoming fixed commitment.
- Overdue count.
- One AI recommendation.

Example:

```text
You have 6 tasks and 2 events today. Your busiest window is 2-5 PM. There is 45 minutes free before dinner.
```

Example with suggestion:

```text
Consider finishing your assignment before lunch. Your afternoon is tightly packed.
```

### Interaction

Actions:

- Refresh summary.
- Plan My Day.
- Replan Remaining Day.
- View Suggestions.
- Dismiss non-critical suggestion.

The summary must not become a chat feed. It should be concise and glanceable.

### States

Loading:

- Show skeleton text lines inside stable card dimensions.
- Do not block timeline rendering.

AI unavailable:

```text
Summary unavailable right now.
```

Fallback:

- Show deterministic schedule summary without AI.

No data:

```text
Nothing planned yet.
```

Action:

```text
Plan My Day
```

AI disabled:

- Hide AI identity.
- Show ordinary schedule summary.

## Overdue Region

Overdue tasks should appear above the current timeline position when they need user attention.

### Behavior

Overdue items should be visible but not panic-inducing.

The region may show:

```text
Needs Attention
```

With task cards or compact rows.

Actions:

- Start now.
- Complete.
- Delay.
- Reschedule.
- Move to tomorrow.
- Leave in Inbox.

If there are multiple overdue tasks, Chrono may offer:

```text
Replan Remaining Day
```

### Visual Treatment

Use restrained warning treatment:

- Amber for moderate attention.
- Red only for critical overdue items.
- Non-color cues such as label and icon.

Do not create a giant red failure banner.

## Timeline

The timeline is the core of Today.

### Timeline Direction

The default timeline is vertical. Time flows top to bottom.

Each hour row should be visually clear enough to understand duration without becoming a rigid spreadsheet.

### Timeline Range

Default visible planning range should use the user's wake and sleep preferences.

If preferences are unknown, default to a broad but practical range such as:

```text
6 AM-11 PM
```

The user should be able to scroll beyond the visible planning range when needed.

### Hour Labels

Hour labels appear on the left side.

Requirements:

- Easy to scan.
- Pinned or visually stable enough during scroll.
- Use tabular numeric behavior where useful.
- Respect 12-hour or 24-hour locale preference.

Examples:

```text
7 AM
8 AM
9 AM
```

### Hour Height

Hour height should support readable cards and drag precision.

The timeline should support zoom levels:

- Compact: useful for seeing the whole day.
- Standard: default.
- Detailed: useful for precise scheduling.

Zoom can be controlled by pinch gestures and an accessible menu alternative.

### Current Time Indicator

The current time indicator is one of the most important elements on Today.

It should include:

- Horizontal line across timeline content.
- Small dot at leading edge.
- Current time label where useful.
- Subtle pulse or glow.

Behavior:

- Updates at least every minute.
- Animates smoothly to new position.
- Does not jump abruptly.
- Remains visible when current time is in view.
- Has a "jump to now" affordance when off-screen.

Accessibility:

VoiceOver should announce current time and relationship to nearby task where useful.

## Timeline Items

Timeline items include:

- Tasks.
- Events.
- Routines.
- Reminders.
- Focus sessions.
- Breaks.
- Free time blocks.
- AI suggestions.

Each type should have a recognizable treatment while still belonging to the same schedule model.

## Task Cards

Task cards represent scheduled work.

### Default Content

Task card should show:

- Title.
- Time or duration.
- Category accent.
- Completion control.
- Priority where relevant.
- Progress or status where relevant.

Optional, depending on card size:

- Subtask count.
- Location.
- Attachment indicator.
- AI suggestion marker.
- Focus start shortcut.

### Visual Structure

Recommended anatomy:

```text
Category Accent
  ↓
Main Content
  Title
  Time / Duration / Status
  Optional Metadata
  ↓
Trailing Completion Control
```

Category color should usually appear as a thin accent, icon, dot, or ring segment. Avoid saturating the whole card.

### Card Height

Card height should reflect duration, with a minimum height that preserves touchability.

Short tasks should remain tappable even if duration is small.

Long tasks should clearly occupy more vertical space.

### Active Task

The active task should be visually elevated.

Possible treatments:

- Slight scale increase.
- Stronger material.
- Subtle glow.
- Live progress ring.
- Remaining time label.
- Focus shortcut.

Example:

```text
Writing Report
42 min remaining
```

The active task should not feel alarming. It should feel like the current center of attention.

### Upcoming Task

The next task should be easy to identify but less prominent than the active task.

Possible label:

```text
Next
```

Or a subtle time status:

```text
Starts in 18 min
```

### Completed Task

When completed:

- Checkbox fills.
- Card compresses slightly.
- Success haptic plays.
- Card moves to Completed Today or fades into collapsed completed region.
- Undo appears.

Do not use default confetti. Completion feedback should feel satisfying and calm.

### Overdue Task

Overdue tasks should show:

- Overdue label.
- Time overdue if useful.
- Recovery actions.
- Warning accent.

Example:

```text
Overdue by 25 min
```

Overdue tasks should not permanently dominate the screen if the user chooses to defer them.

## Event Cards

Events represent fixed or calendar-linked commitments.

Event cards should show:

- Title.
- Start and end time.
- Calendar source.
- Location if available.
- Travel time warning if relevant.
- Read-only state if imported and not editable.

Events should feel slightly more fixed than tasks. They may have less prominent completion controls or none at all.

If an event comes from an external calendar, the calendar source color may appear as an accent.

Read-only event interactions:

- View details.
- Open in source calendar if supported.
- Hide calendar source.
- Use event as scheduling constraint.

## Routine Cards

Routines represent repeated structured behavior.

Routine cards should show:

- Routine title.
- Time range.
- Progress through steps if applicable.
- Repeat identity.
- Completion control if the routine has actionable steps.

Example:

```text
Morning Reset
3 steps
```

Routines should feel like planned structure, not one-off tasks.

## Reminder Items

Reminders may be point-in-time objects rather than duration blocks.

Reminder display should be compact:

- Icon.
- Title.
- Trigger time or location.
- Complete/dismiss action.

If a reminder gains duration, it can become task-like.

## Break Blocks

Breaks are intentional time, not empty space.

Break blocks should be visually quiet and restorative.

Content:

- Break label.
- Duration.
- Optional suggestion.

Example:

```text
Break
15 min
```

Breaks should be considered by AI scheduling and focus planning.

## Free Time Blocks

Free time should be visible.

It may appear as lightly tinted regions between scheduled items.

Content examples:

```text
30 min free
```

```text
Good window for reading
```

```text
Deep work opportunity
```

Free time blocks should be tappable or selectable for creation:

- Add task here.
- Start focus.
- Ask AI what fits.
- Protect as break.

Free time should not make the interface feel empty. It should communicate capacity.

## Completed Today Section

Completed tasks should be available without cluttering the timeline.

Default behavior:

- Completed tasks collapse into a section.
- Header shows count.
- User can expand.

Example:

```text
Completed Today
12
```

Expanded section should preserve:

- Task title.
- Completion time.
- Category.
- Undo or reopen where applicable.

Completed items from previous days should not dominate Today unless relevant.

## Floating Action Button

The floating action button provides creation.

Default actions:

- Task.
- Event.
- Routine.
- Reminder.
- Focus.

Today-specific behavior:

- Tap opens Quick Add or action menu depending on user preference.
- Long press may open action menu directly.
- If a free time block is selected, creation should inherit that time context.

The button must remain reachable and must not obscure timeline content. Bottom inset should account for the floating navigation and FAB.

## Quick Add On Today

Quick Add should be optimized for capture.

Entry points:

- Floating action button.
- Pull-up gesture.
- Empty state.
- Free time block.
- Keyboard shortcut on iPad.

Placeholder:

```text
What do you need to do?
```

Natural language examples:

```text
Study finance tonight for 90 min
Gym tomorrow at 7
Call mom after dinner
Read for 30 minutes before bed
```

After parse:

- Show compact preview.
- Add to timeline if time is known.
- Add to Inbox if unscheduled.
- Ask only missing details if ambiguous.

## Gestures

Today should support direct manipulation.

### Task Card Gestures

Tap:

- Open task editor or details.

Checkbox tap:

- Complete task.

Swipe right:

- Complete.

Swipe left:

- Delete or more actions, depending on destructive action policy.

Long press:

- Lift for drag.

Drag:

- Reschedule.

Resize handle:

- Change duration.

Double tap:

- Open editor or quick action depending on context.

### Timeline Gestures

Scroll:

- Move through day.

Pinch:

- Zoom timeline scale.

Tap empty time:

- Select time.

Double tap empty time:

- Create item at time.

Pull down:

- Search or refresh depending on region and final interaction decision.

### Accessible Alternatives

Every gesture must have an accessible alternative:

- Actions menu.
- Move earlier/later controls.
- Change time sheet.
- Add at selected time.
- Zoom controls.

## Drag And Drop Behavior

Dragging should feel physical and precise.

### Drag Start

After long press:

- Light or medium haptic.
- Card lifts.
- Scale increases subtly.
- Shadow/elevation increases.
- Other timeline items make room where relevant.
- Time grid becomes more legible.

### During Drag

Show:

- Destination time.
- Duration footprint.
- Conflict state.
- Snap interval.

Default snap interval:

```text
5 minutes
```

This may be adjusted at different zoom levels.

### Drop

On valid drop:

- Medium haptic.
- Card settles with spring.
- Time updates.
- Undo appears.

On invalid drop:

- Card returns or opens conflict resolver.
- Warning haptic if appropriate.

## Conflict Behavior

Conflicts should be visible and resolvable.

Conflict causes:

- Overlapping task.
- Overlapping event.
- Travel time conflict.
- Focus session overlap.
- Calendar source constraint.

Visual treatment:

- Amber outline or glow.
- Conflict label.
- Non-color cue.

Conflict actions:

- Move this item.
- Move other item where editable.
- Shorten this item.
- Schedule after.
- Split task.
- Ignore.

If ignored, conflict remains visible but less aggressive.

## Search From Today

Search should be reachable from the header or pull gesture.

Search scope:

- Tasks.
- Events.
- Routines.
- Reminders.
- Notes.
- Categories.
- Locations.
- Tags.

Selecting a result should:

- Open item.
- Or scroll/animate Today or Calendar to the item's time.

Search should preserve context when dismissed.

## Date Navigation From Today

Today may support nearby date navigation without becoming Calendar.

Allowed:

- Jump to today.
- Move to previous/next day.
- Open compact date picker.

If the user needs week/month/year context, route to Calendar.

When viewing another date, the screen should clearly show that it is not today.

Example:

```text
Tomorrow
Wednesday, August 5
```

## Empty State

If Today has no scheduled items:

Primary message:

```text
Nothing planned today.
```

Supporting message:

```text
Add a task or let Chrono help build a realistic plan.
```

Primary action:

```text
Plan My Day
```

Secondary action:

```text
Add Task
```

If calendar is not connected:

```text
Connect your calendar to plan around existing events.
```

Action:

```text
Connect Calendar
```

The empty state should not be a decorative dead end. It should create the next useful action.

## Loading State

Today should load progressively.

Priority:

1. Local cached timeline.
2. Header and date.
3. Task and event cards.
4. Sync updates.
5. AI summary.

AI summary must not block timeline rendering.

Skeletons:

- Preserve hour rows.
- Show card placeholders at known cached positions if possible.
- Avoid full-screen spinner unless no local data exists and app is initializing.

## Offline State

Today must remain useful offline.

Offline capabilities:

- View cached schedule.
- Create tasks.
- Edit local Chrono-created tasks.
- Complete tasks.
- Reschedule tasks.
- Start local focus session where possible.

Offline limitations:

- AI planning may be unavailable.
- External calendar sync unavailable.
- Cross-device changes delayed.
- Some widget or Live Activity updates may be limited.

Offline indicator should be subtle:

```text
Offline. Changes will sync later.
```

Item-level pending sync indicator should appear only when relevant.

## Sync And Conflict State

If a task changes on another device:

```text
This task changed on another device.
```

Actions:

- Review.
- Keep Local.
- Use Latest.

If calendar sync fails:

```text
Calendar sync failed.
```

Actions:

- Retry.
- Manage Calendars.

Sync issues should not make Today unusable unless data integrity is at risk.

## Permission-Limited State

If calendar permission is denied:

- Today still shows Chrono-created tasks.
- Calendar-dependent AI suggestions disclose limited context.

Message:

```text
Calendar is not connected. Chrono may miss existing events when planning.
```

Action:

```text
Connect Calendar
```

If notification permission is denied:

- Today works normally.
- Reminder setup shows notification-limited state.

If location permission is denied:

- Travel-time suggestions are unavailable.
- Location reminders are unavailable.

## AI Suggestions On Today

AI suggestions should be sparse and useful.

Appropriate moments:

- Empty day.
- Overloaded day.
- Free time block.
- Overdue tasks.
- Conflict.
- Unscheduled Inbox tasks.
- Focus opportunity.
- End-of-day review.

Suggestion examples:

```text
You have 45 minutes free before your next event. Good window for reading.
```

```text
This afternoon is tightly packed. Move one flexible task to tomorrow?
```

```text
Your assignment is unscheduled and due tomorrow.
```

Actions should be specific:

- Schedule.
- Move.
- Shorten.
- Ignore.
- Explain.

AI should not show constant coaching. Today belongs to the user's plan.

## Haptics

Today haptics:

- Task tap: light where appropriate.
- Task complete: success.
- Drag start: light.
- Drag release: medium.
- Invalid drop: warning.
- Task created: medium or success.
- Undo: light.
- Conflict resolved: medium.
- Timeline zoom step: soft.

Haptics should respect system settings and not fire excessively during continuous drag.

## Motion

Motion should explain continuity.

Required motion patterns:

- Header compression on scroll.
- AI summary collapse where used.
- Task card lift on drag.
- Task card settle on drop.
- Completion morph.
- Timeline gap closing after completion.
- Current time indicator smooth movement.
- Free time selection expansion.
- Today-to-Focus transition.

Reduce Motion:

- Replace large shared-element transitions with simple fades or slides.
- Remove parallax.
- Reduce pulsing current time indicator.
- Keep state changes clear.

## Accessibility

Today must be fully accessible.

### VoiceOver

Task card label example:

```text
Task. Finance reading. Today, 10:30 AM to 11:30 AM. Medium priority. Starts in 15 minutes. Double tap to edit. Swipe up or down for actions.
```

Event label example:

```text
Event. Statistics class. 1 PM to 2:15 PM. University calendar. Location: Room 204.
```

Free time label example:

```text
Free time. 45 minutes available from 4:15 PM to 5 PM. Double tap to add a task.
```

Conflict label example:

```text
Conflict. This task overlaps with Economics class by 15 minutes.
```

### Dynamic Type

At larger text sizes:

- Preserve task title and time first.
- Collapse secondary metadata.
- Increase card height where necessary.
- Avoid clipping text.
- Allow cards to open detail for full content.

### Non-Gesture Actions

Actions menu must provide:

- Complete.
- Edit.
- Start Focus.
- Reschedule.
- Change Duration.
- Move to Inbox.
- Delete.

### Non-Color Cues

Priority, conflict, overdue, completion, AI suggestion, and calendar source must not rely only on color.

## Performance Requirements

Today must feel fast.

Targets:

- Timeline renders cached data immediately.
- Smooth scroll at 60 fps minimum.
- 120 fps on ProMotion devices where feasible.
- Drag and resize remain responsive.
- Current time indicator updates without jank.
- Completion animation does not block input.
- Thousands of historical items should not slow current day.

Implementation later should use virtualization or equivalent techniques for long timelines and history-heavy users.

## Analytics Events

Future implementation may track privacy-conscious product analytics for:

- Task created from Today.
- Task completed from Today.
- Drag reschedule.
- AI suggestion viewed.
- AI suggestion accepted.
- Conflict resolved.
- Plan My Day used.
- Focus started from Today.
- Empty state action selected.

Analytics must not collect sensitive task titles or private calendar content unless explicitly designed with privacy safeguards.

## Today Review Checklist

Use this checklist when reviewing Today:

- Does the screen answer what is happening now?
- Is the next task obvious?
- Is free time visible?
- Can the user capture a task quickly?
- Can the user reschedule without opening a full editor?
- Are overdue tasks recoverable instead of shameful?
- Are AI suggestions sparse and useful?
- Does the timeline remain readable with a busy day?
- Does the screen work offline?
- Does it support Dynamic Type and VoiceOver?
- Are gestures paired with accessible alternatives?
- Does completion feel satisfying but calm?
- Does the screen preserve the single schedule model?

## Decision Summary

The Today screen is Chrono's central product surface.

It must provide:

- Floating day header.
- AI or deterministic daily summary.
- Overdue recovery.
- Vertical time-based timeline.
- Current time indicator.
- Scheduled tasks, events, routines, reminders, breaks, and free time.
- Direct manipulation for rescheduling and duration changes.
- Fast Quick Add.
- Calm completion behavior.
- Conflict visibility and resolution.
- Offline and sync-aware states.
- Permission-limited states.
- Accessibility-first alternatives.
- Smooth native-feeling motion and haptics.

Today should make the user feel oriented and capable. It is the screen that determines whether Chrono feels like a real planner or just another task list.

