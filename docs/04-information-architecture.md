# Information Architecture

## Purpose

This document defines Chrono's information architecture. It describes the product's major areas, object model, hierarchy, relationships, content groupings, and rules for where features belong.

Information architecture is not navigation. Navigation is the user's movement through the product and will be specified in `05-navigation.md`. This document defines the underlying structure that navigation exposes.

Chrono's information architecture must support the product thesis:

> Do not manage tasks. Manage your time.

The system should organize the user's day around time, while still supporting unscheduled work, routines, calendar sources, focus sessions, insights, settings, and AI planning.

## Architectural Thesis

Chrono is built around one central object:

```text
The user's schedule.
```

The schedule is not only a calendar. It is the complete plan of commitments, intentions, routines, breaks, reminders, and focus sessions that occupy or relate to time.

The app has many surfaces:

- Today.
- Calendar.
- Focus.
- Insights.
- Settings.
- Widgets.
- Live Activities.
- Apple Watch.
- Notifications.
- AI planning sheets.

But these surfaces should not represent separate product worlds. They are different views into the same planning system.

## Top-Level Product Areas

Chrono has five primary product areas:

```text
Today
Calendar
Focus
Insights
Settings
```

It also has system-level supporting areas:

```text
Authentication
Onboarding
Global Search
Quick Add
Task Editor
AI Planner
Notifications
Widgets
Live Activities
Apple Watch
```

Primary areas are persistent destinations. Supporting areas are entered from context and should not behave like separate tabs.

## Primary Object Model

Chrono's product model begins with timeline items.

### Timeline Item

A timeline item is any object that can appear in time or relate directly to time.

Timeline item types:

- Task.
- Event.
- Routine.
- Reminder.
- Focus Session.
- Break.

A timeline item may be scheduled, partially scheduled, or unscheduled depending on type and state.

### Task

A task is an actionable item the user intends to complete.

Tasks may have:

- Title.
- Description.
- Start time.
- End time.
- Duration.
- Deadline.
- Priority.
- Category.
- Subtasks.
- Notes.
- Attachments.
- Location.
- Repeat rule.
- Completion state.
- AI suggestions.

Tasks may live in the Inbox if unscheduled.

### Event

An event is a time-bound commitment, usually calendar-like.

Events may be:

- Created inside Chrono.
- Imported from Apple Calendar.
- Imported from Google Calendar.
- Imported from future calendar integrations.

Events usually have fixed start and end times. Some events may be editable depending on calendar source permissions.

### Routine

A routine is a repeated pattern of tasks or time blocks.

Examples:

- Morning routine.
- Workout routine.
- Study block.
- Evening reset.
- Weekly review.

Routines may generate timeline items according to rules. The routine definition and generated occurrences should be conceptually distinct, even if implementation later stores them in related tables.

### Reminder

A reminder is a time, location, or context-triggered prompt.

Reminders may be attached to tasks or exist independently. If a reminder has no duration, it may appear as a point-in-time item rather than a time block.

### Focus Session

A focus session is a period of intentional work or attention.

Focus sessions may be:

- Planned ahead.
- Started from a task.
- Started manually.
- Generated from a routine.
- Recorded after completion.

Focus sessions connect planning to execution. When tied to a task, they should contribute to task progress and insights.

### Break

A break is an intentional rest period.

Breaks should be represented in the schedule when they protect capacity or are part of a focus rhythm. Breaks are not empty time. They are planned recovery.

## Secondary Object Model

Secondary objects provide organization, identity, and behavior.

### Category

Categories group work by domain.

Default categories:

- Work.
- Study.
- Health.
- Fitness.
- Personal.
- Meetings.
- Travel.
- Finance.
- Shopping.
- Reading.
- Entertainment.

Categories may include:

- Name.
- Icon.
- Color.
- Emoji.
- AI scheduling preference.
- Default duration.
- Default focus scene.
- Visibility rules.

Categories should be user-customizable.

### Priority

Priority expresses importance or urgency.

Priority levels:

- Low.
- Medium.
- High.
- Critical.

Priority affects:

- Visual emphasis.
- AI scheduling order.
- Reminder timing.
- Conflict recommendations.
- Insight grouping.

Priority must not be communicated by color alone.

### Calendar Source

A calendar source represents an origin of calendar events.

Examples:

- Chrono.
- Apple Calendar.
- Google Calendar.
- Work calendar.
- University calendar.
- Family calendar.
- Holidays.

Calendar sources may have:

- Name.
- Color.
- Provider.
- Visibility.
- Sync status.
- Permission level.
- Error state.

### Repeat Rule

A repeat rule defines recurring behavior.

Supported recurrence concepts:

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
- Custom recurrence.
- End after occurrences.
- End on date.
- Never end.

The detailed recurrence model will be specified later in task, database, and API documents.

### Attachment

Attachments may belong to tasks, events, routines, or notes.

Attachment types:

- File.
- Photo.
- URL.
- Voice note.
- Future rich media.

Attachments should not be central to the v1 planning experience, but the information architecture should allow them.

### Note

A note is lightweight supporting information.

Notes may exist:

- Inside a task.
- Inside an event.
- Inside a routine.
- Inside a focus journal entry.
- As a quick planning note if supported.

Chrono is not a notes-first app. Notes should support planning and execution.

### Tag

Tags are optional flexible labels.

Tags can cut across categories:

- Deep work.
- Errand.
- Waiting.
- Admin.
- Exam.
- Client.

Tags should be optional and should not replace categories in the primary experience.

### Location

Location may be attached to tasks, events, and reminders.

Location supports:

- Travel time.
- Arrival reminders.
- Conflict warnings.
- Calendar context.
- AI scheduling decisions.

Location access should be permissioned contextually.

## System-Level Objects

### User

The user owns schedule data, settings, integrations, preferences, and AI controls.

User information includes:

- Account identity.
- Profile.
- Time zone.
- Locale.
- Work or school schedule where provided.
- Wake and sleep preferences.
- Notification preferences.
- AI preferences.
- Privacy settings.
- Subscription state.

### Preferences

Preferences control app behavior.

Preference groups:

- Appearance.
- Calendar.
- Timeline.
- Focus.
- Notifications.
- AI.
- Privacy.
- Widgets.
- Live Activities.
- Accessibility-related app settings.

System accessibility settings should be respected separately from app preferences.

### Integration

An integration connects Chrono to an external system.

Integration examples:

- Apple Calendar.
- Google Calendar.
- Apple Reminders.
- Siri Shortcuts.
- HealthKit.
- Apple Music.
- Spotify in future.
- Outlook in future.

Integrations have permission, sync, failure, and disconnected states.

### AI Proposal

An AI proposal is a suggested change or generated plan that has not yet been applied.

AI proposals may include:

- New tasks.
- Moved tasks.
- Shortened tasks.
- Suggested breaks.
- Conflict resolutions.
- Routine suggestions.
- Subtasks.
- Weekly plan changes.

AI proposals should be previewable, editable, dismissible, and reversible after application.

## Primary Hierarchy

The high-level hierarchy is:

```text
Chrono
  Authentication
  Onboarding
  App
    Today
      Timeline
      AI Summary
      Inbox Entry Points
      Completed Today
      Quick Add
    Calendar
      Agenda
      Day
      Three-Day
      Week
      Month
      Year
      Calendar Sources
    Focus
      Current Session
      Timer Modes
      Ambient Scenes
      Session Controls
      Session History
    Insights
      Daily Review
      Weekly Review
      Time Allocation
      Focus Analytics
      Category Trends
      Planning Accuracy
    Settings
      Account
      Appearance
      Calendars
      Notifications
      AI
      Focus
      Widgets And Live Activities
      Privacy
      Data
      Subscription
      Advanced
  Supporting Surfaces
    Global Search
    Task Editor
    Event Editor
    Routine Editor
    AI Planner
    Conflict Resolver
    Permission Explainers
    Notification Actions
    Widgets
    Live Activities
    Apple Watch
```

## Today Information Architecture

Today is the default planning surface.

Today contains:

- Floating header.
- Date and greeting.
- AI summary.
- Overdue items.
- Timeline.
- Current time indicator.
- Scheduled tasks.
- Calendar events.
- Routines.
- Reminders.
- Free time blocks.
- Completed section.
- Floating action button.
- Quick Add.

Today should prioritize the current day. It may allow navigation to adjacent days, but extended date exploration belongs in Calendar.

### Today Content Order

The default Today hierarchy should be:

1. Current day identity.
2. AI summary or planning status.
3. Urgent overdue items if present.
4. Current time and current task.
5. Upcoming scheduled items.
6. Free time.
7. Completed tasks.
8. Lower-priority suggestions.

The exact layout will be specified in `09-today-screen.md`.

## Calendar Information Architecture

Calendar provides time-scale navigation.

Calendar contains:

- Calendar header.
- View selector.
- Date strip or picker.
- Active calendar view.
- Calendar source controls.
- Filters.
- Search.
- Conflict indicators.
- Free time suggestions.

Calendar views:

- Agenda.
- Day.
- Three-day.
- Week.
- Month.
- Year.

Calendar should not create a separate data model from Today. It should expose the same timeline items across broader time ranges.

## Focus Information Architecture

Focus is the execution environment.

Focus contains:

- Current task or selected focus target.
- Timer.
- Timer mode.
- Ambient scene.
- Ambient audio.
- Session controls.
- AI coach.
- Session statistics.
- Break state.
- Completion flow.
- Focus journal.
- Session history.

Focus can be entered from:

- Today.
- Task card.
- Calendar item.
- Floating action button.
- Widget.
- Live Activity.
- Dynamic Island.
- Siri Shortcut.
- Apple Watch.

Focus must be able to operate with or without a scheduled task, though task-linked focus is preferred.

## Insights Information Architecture

Insights is the reflection and planning intelligence area.

Insights contains:

- Daily summary.
- Weekly summary.
- Time allocation.
- Category distribution.
- Focus analytics.
- Completion trends.
- Planning accuracy.
- Routine consistency.
- AI observations.
- Suggested planning adjustments.

Insights should be structured around questions, not chart types.

Example sections:

- Where did my time go?
- What did I complete?
- What kept slipping?
- When did I focus best?
- What should I adjust next week?

Insights should link back to planning actions where useful.

## Settings Information Architecture

Settings contains app configuration and account control.

Settings groups:

- Account.
- Profile.
- Appearance.
- Timeline.
- Calendars.
- Reminders.
- Notifications.
- AI.
- Focus.
- Widgets.
- Live Activities.
- Apple Watch.
- Siri Shortcuts.
- Privacy.
- Data export.
- Subscription.
- Help.
- Advanced.

Settings should be searchable. It should be organized by user intent rather than technical implementation.

## Inbox Architecture

The Inbox is not a primary tab in v1, but it is an important object collection.

The Inbox contains unscheduled tasks and possibly unsorted captures.

Inbox items have:

- No required start time.
- No required duration.
- Optional deadline.
- Optional category.
- Optional priority.

Inbox entry points:

- Today summary.
- Quick Add result when no time is chosen.
- Search.
- Task editor.
- AI planner.

Inbox actions:

- Schedule.
- Ask AI to schedule.
- Assign category.
- Add duration.
- Convert to routine.
- Complete.
- Delete.

The Inbox should not become a dumping ground hidden from the user. Today and AI planning should surface unscheduled work when it affects capacity.

## Search Architecture

Global Search should index:

- Tasks.
- Events.
- Routines.
- Reminders.
- Notes.
- Categories.
- Locations.
- Tags.
- Calendar sources where useful.
- Settings.

Search should support:

- Instant text results.
- Filters.
- Recent searches.
- Jump to date or item.
- Search within notes and descriptions.

Search results should preserve context. Selecting a result should animate or navigate to the relevant timeline or detail surface.

## AI Planner Architecture

AI Planner is a supporting intelligence layer, not a primary tab.

AI Planner can appear in:

- Today.
- Quick Add.
- Task Editor.
- Calendar.
- Focus.
- Insights.
- Onboarding.

AI Planner operates on:

- Timeline items.
- Calendar availability.
- User preferences.
- Categories.
- Priorities.
- Deadlines.
- Focus history.
- Planning patterns.
- User prompts.

AI Planner produces:

- Suggestions.
- Explanations.
- Schedule proposals.
- Subtask breakdowns.
- Duration estimates.
- Conflict resolutions.
- Insight observations.

Meaningful AI changes should be represented as proposals before application.

## Notification Architecture

Notifications are output surfaces for schedule state.

Notification categories:

- Upcoming task.
- Upcoming event.
- Start focus.
- Focus complete.
- Break reminder.
- Missed task.
- Daily planning.
- Weekly review.
- AI suggestion.
- Conflict warning.
- Location reminder.

Notifications should respect:

- User preferences.
- Focus status.
- Privacy settings.
- Quiet hours.
- System notification permissions.

Notifications should provide actions where useful:

- Complete.
- Delay.
- Start Focus.
- Reschedule.
- Dismiss.

## Widget And Live Activity Architecture

Widgets and Live Activities are glanceable surfaces.

Widgets may show:

- Current task.
- Next task.
- Today's timeline.
- Progress ring.
- Quick add.
- Start focus.

Live Activities may show:

- Active focus session.
- Current task countdown.
- Next scheduled task.
- Active routine.

Dynamic Island may show:

- Progress ring.
- Remaining time.
- Current activity icon.
- Pause or end controls in expanded state.

These surfaces should not create independent logic. They should reflect app schedule state.

## Apple Watch Architecture

Apple Watch is a companion execution surface.

Primary Watch functions:

- View current task.
- View next task.
- Start focus.
- Pause focus.
- Complete task.
- See remaining time.
- Receive focus and task alerts.

Apple Watch should not attempt to expose full calendar planning in v1.

## Cross-Cutting States

Every major object and surface must account for state.

### Timeline Item States

Timeline items may be:

- Unscheduled.
- Scheduled.
- Active.
- Upcoming.
- Completed.
- Overdue.
- Skipped.
- Canceled.
- Deleted.
- Pending sync.
- Sync conflicted.
- AI suggested.
- AI applied.

### Calendar Source States

Calendar sources may be:

- Connected.
- Disconnected.
- Syncing.
- Failed.
- Permission limited.
- Read-only.
- Hidden.

### AI Proposal States

AI proposals may be:

- Draft.
- Previewed.
- Edited.
- Applied.
- Dismissed.
- Expired.
- Failed.
- Undone.

### Focus Session States

Focus sessions may be:

- Planned.
- Running.
- Paused.
- Completed.
- Canceled.
- Interrupted.
- Logged.

## Ownership Rules

Chrono-created items should be fully editable.

Imported calendar events may be limited by provider permissions.

Apple Reminders items may have platform-specific constraints.

AI-generated items belong to the user only after acceptance.

Routine-generated occurrences should maintain a relationship to the routine definition.

Deleted items may require soft deletion for sync, undo, and conflict handling.

## Information Architecture Boundaries

### What Belongs In Today

Today should contain what helps the user act on the current day:

- Current plan.
- Current task.
- Upcoming tasks and events.
- Free time.
- Overdue work.
- Today's completed work.
- Immediate AI suggestions.

Today should not become a full analytics dashboard or settings surface.

### What Belongs In Calendar

Calendar should contain broader time navigation:

- Multi-day planning.
- Date selection.
- Source filtering.
- Event density.
- Month and week context.

Calendar should not duplicate Focus or Insights as primary content.

### What Belongs In Focus

Focus should contain execution support:

- Timer.
- Task context.
- Distraction reduction.
- Breaks.
- Session stats.
- Ambient controls.

Focus should not become a general task editor.

### What Belongs In Insights

Insights should contain reflection:

- Trends.
- Patterns.
- Reviews.
- Planning accuracy.
- AI observations.

Insights should not become a live command center for today's plan.

### What Belongs In Settings

Settings should contain durable preferences and account controls.

Settings should not be used for frequent planning actions.

## Information Scent

Users should always understand where to go.

Examples:

- To see what to do now, go to Today.
- To inspect next week, go to Calendar.
- To work on one task, go to Focus.
- To understand patterns, go to Insights.
- To change behavior, go to Settings.
- To capture quickly, use the floating action button.
- To find anything, use Search.

If a feature does not fit one of these statements, its placement should be reconsidered.

## Decision Summary

Chrono's information architecture is based on:

- One shared schedule model.
- Timeline items as the primary object family.
- Five primary product areas: Today, Calendar, Focus, Insights, Settings.
- Supporting surfaces for capture, editing, AI planning, search, notifications, widgets, Live Activities, and Apple Watch.
- Inbox as an important unscheduled collection, not a primary tab in v1.
- AI proposals as previewable objects before meaningful schedule changes.
- Calendar and Today as different views of the same data.
- Focus as execution tied back to tasks and sessions.
- Insights as reflection derived from actual planning and completion data.
- Settings as durable configuration.

This architecture should guide navigation, screen design, database design, API contracts, and future implementation repositories.

