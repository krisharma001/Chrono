# Watch App

## Purpose

The Apple Watch app is Chrono's glanceable companion for current tasks, focus sessions, quick completion, and lightweight schedule awareness.

The Watch app should not attempt to reproduce the full iPhone planner. It should help users act quickly when their phone is not in hand.

## Watch Thesis

Apple Watch is for now and next.

Chrono on Watch should answer:

- What am I doing now?
- What is next?
- How much time remains?
- Can I start, pause, complete, or delay quickly?

It should not be a full calendar editor, settings hub, or analytics dashboard.

## Primary Watch Surfaces

Supported surfaces:

- Current Task.
- Next Task.
- Focus Session.
- Today Glance.
- Quick Actions.
- Complications.
- Notifications.

## Current Task

Current Task shows:

- Task title or privacy-safe label.
- Time remaining.
- Category indicator.
- Completion action.
- Start Focus action.

If no current task:

```text
No active task.
```

Show next task if available.

## Next Task

Next Task shows:

- Title.
- Start time.
- Time until start.
- Category.

Actions:

- Start early.
- Delay.
- Open on iPhone.

## Focus Session

Focus Session is the most important Watch flow.

Content:

- Timer.
- Task title.
- Mode.
- Progress.
- Pause/resume.
- End.
- Complete task.

Haptics:

- Start.
- Pause.
- Break.
- Complete.

Watch should stay in sync with iPhone Focus state.

## Today Glance

Today Glance gives a compact schedule preview.

Content:

- Current item.
- Next two or three items.
- Free time summary if useful.

Do not show a dense full-day timeline on Watch.

## Quick Actions

Watch quick actions:

- Complete current task.
- Start Focus.
- Pause Focus.
- Resume Focus.
- Delay task.
- Add quick reminder if supported.

Actions should be large, clear, and haptic.

## Complications

Complication content:

- Current task.
- Next task.
- Focus timer.
- Progress ring.

Privacy settings should control title detail.

Generic mode:

```text
Focus
24m
```

Detailed mode:

```text
Study
24m
```

## Notifications

Watch notifications may include:

- Upcoming task.
- Start focus.
- Focus complete.
- Break.
- Next event.
- Missed task.

Actions:

- Complete.
- Delay.
- Start Focus.

Notification copy must be short.

## Handoff To iPhone

Some actions should hand off to iPhone:

- Edit task details.
- Resolve complex conflict.
- Review AI schedule proposal.
- Manage settings.
- View full calendar.

Watch should show:

```text
Continue on iPhone.
```

## Offline And Connectivity

Watch should support limited behavior if phone connectivity is unavailable:

- Show cached current/next tasks.
- Continue local focus timer.
- Queue completion action if safe.

Limitations:

- AI unavailable.
- Full sync delayed.
- Calendar edits limited.

## Privacy

Watch displays may be visible to others.

Privacy controls:

- Show full title.
- Show category only.
- Show generic label.

Default should be conservative.

## Accessibility

Watch app must support:

- VoiceOver.
- Dynamic Type.
- Large touch targets.
- Clear haptics.
- High contrast.

Timer label example:

```text
Focus session. 24 minutes remaining. Double tap to pause.
```

## Decision Summary

Chrono Watch app should:

- Focus on now and next.
- Support current task, next task, focus control, quick completion, notifications, and complications.
- Avoid full planning complexity.
- Hand off complex actions to iPhone.
- Respect privacy, accessibility, and connectivity limits.

