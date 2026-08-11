# Notifications

## Purpose

Notifications help Chrono protect the user's plan outside the app. They should remind, warn, summarize, and support quick action without becoming noisy.

Notifications must be useful, private, configurable, and respectful of system focus modes.

## Notification Thesis

Chrono notifications should protect attention, not compete for it.

The app should notify when timing matters:

- A task is about to start.
- A focus session is ready.
- A schedule conflict needs attention.
- A daily plan is available.
- A weekly review is ready.

It should avoid constant motivational nudges.

## Notification Categories

Supported notification categories:

- Upcoming task.
- Upcoming event.
- Start focus.
- Focus complete.
- Break reminder.
- Missed task.
- Overdue task.
- Daily planning summary.
- Weekly review.
- AI suggestion.
- Conflict warning.
- Location reminder.

Each category should be independently configurable where practical.

## Permission Flow

Before requesting system notification permission, Chrono should explain:

```text
Enable notifications for upcoming tasks, focus sessions, daily planning, and weekly review.
```

Actions:

- Enable Notifications.
- Not Now.

If denied, Chrono should remain usable and provide a Settings path.

## Upcoming Task Notifications

Purpose:

- Help user prepare for scheduled tasks.

Default timing:

- At start time.
- Optional before start time.

Actions:

- Start.
- Start Focus.
- Delay.
- Complete.

Privacy:

- Respect notification preview settings.

Private example:

```text
Upcoming task
```

Detailed example:

```text
Study finance starts in 10 minutes.
```

## Event Notifications

Chrono may mirror or supplement calendar event reminders where appropriate.

Rules:

- Avoid duplicate reminders when external calendar already notifies.
- Respect calendar source settings.
- Use event reminders for schedule context and conflict warnings.

## Focus Notifications

Focus notifications:

- Start focus reminder.
- Break start.
- Break end.
- Session complete.
- Wrap-up warning before next event.

During Focus, Chrono should silence non-essential Chrono notifications.

## Missed And Overdue Notifications

Missed task notification should be calm.

Good:

```text
Task missed. Reschedule it?
```

Avoid:

```text
You failed to complete your task.
```

Actions:

- Reschedule.
- Move to Tomorrow.
- Complete.
- Dismiss.

## Daily Summary

Daily summary may appear in the morning or at a user-selected time.

Content:

- Number of tasks.
- First commitment.
- Busiest window.
- Free time.
- Plan My Day action.

Example:

```text
Today: 5 tasks, 2 events. Your busiest window is 2-5 PM.
```

## Weekly Review

Weekly review notification should be optional.

Example:

```text
Your weekly review is ready.
```

Actions:

- Review.
- Later.

## AI Suggestion Notifications

AI suggestion notifications should be off or quiet by default unless the user opts in.

Appropriate:

- Overloaded day warning.
- Unscheduled deadline risk.
- Recovery suggestion.

Inappropriate:

- Generic productivity encouragement.
- Frequent reminders to use AI.

## Location Reminders

Location reminders require contextual permission.

Use cases:

- Remind when arriving.
- Remind when leaving.
- Travel time warning.

If location permission is denied, tasks remain usable without location behavior.

## Notification Actions

Common actions:

- Complete.
- Delay.
- Start Focus.
- Reschedule.
- Plan Day.
- Dismiss.

Actions should update Chrono state reliably and sync later if offline.

## Quiet Hours

Users should configure quiet hours.

During quiet hours:

- Suppress non-critical reminders.
- Allow user-selected exceptions.
- Respect system Focus modes.

Chrono should not override system Focus settings.

## Privacy Controls

Notification privacy levels:

- Full detail.
- Category only.
- Generic.

Examples:

Full:

```text
Therapy appointment at 3 PM.
```

Generic:

```text
Upcoming event at 3 PM.
```

Users should control Lock Screen detail.

## Error And Permission States

Permission denied:

```text
Notifications are off.
```

Action:

- Open System Settings.

Delivery failed is usually not user-visible unless system state requires action.

## Accessibility

Notifications should use clear text and actionable labels.

Actions must be understandable without opening the app.

Avoid overly long notification copy.

## Decision Summary

Chrono notifications should:

- Be configurable by category.
- Protect timing and attention.
- Support quick actions.
- Respect privacy, quiet hours, and system Focus modes.
- Avoid guilt, hype, and noise.

