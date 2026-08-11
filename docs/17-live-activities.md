# Live Activities

## Purpose

Live Activities extend Chrono's active schedule state to the Lock Screen and Dynamic Island. They should provide glanceable timing, progress, and limited controls for current tasks, focus sessions, routines, and upcoming commitments.

Live Activities must be useful without exposing private information unnecessarily.

## Live Activity Thesis

Live Activities should show what is happening now, not recreate the app outside the app.

They are for:

- Current focus session.
- Current task countdown.
- Active routine.
- Next scheduled task.

They are not for full planning, editing, or analytics.

## Supported Live Activity Types

V1 candidates:

- Focus Session Live Activity.
- Current Task Live Activity.
- Routine Live Activity.

Future:

- Commute or travel-aware event.
- Multi-step routine.
- AI replanning preview, likely not ideal for Live Activity.

## Focus Session Live Activity

Content:

- Task title or privacy-safe label.
- Remaining time.
- Progress ring.
- Mode.
- Pause/resume control where supported.
- End control where appropriate.

States:

- Running.
- Paused.
- Break.
- Complete.
- Ending soon.

Tap routes to Focus Mode.

## Current Task Live Activity

Content:

- Current task.
- Time remaining.
- Next item.
- Progress.

Actions:

- Start Focus.
- Complete.
- Delay where supported.

This should be used carefully. Not every task needs a Live Activity.

## Routine Live Activity

Content:

- Routine name.
- Current step.
- Progress through steps.
- Remaining time.

Actions:

- Complete step.
- Pause.
- End.

Routine Live Activities are useful for morning/evening routines.

## Dynamic Island

Compact state:

- Progress indicator.
- Icon.

Minimal state:

- Small timer/progress cue.

Expanded state:

- Title or privacy-safe label.
- Remaining time.
- Pause/resume.
- End.
- Next item if space allows.

Tapping opens the active in-app surface.

## Lock Screen Privacy

Users must control detail level:

- Full title.
- Category only.
- Generic.

Examples:

Full:

```text
Study finance
24 min remaining
```

Generic:

```text
Focus Session
24 min remaining
```

Privacy defaults should be conservative.

## Activity Lifecycle

Start when:

- Focus session begins.
- User starts current task countdown.
- Routine starts.

Update when:

- Timer changes.
- Session pauses/resumes.
- Break starts.
- Task completes.
- Next task changes.

End when:

- Session completes.
- User ends session.
- Task completes.
- Routine completes.
- Activity expires.

Activities should not linger after relevance ends.

## Controls

Possible controls:

- Pause.
- Resume.
- End.
- Complete.
- Delay.
- Open.

Controls must be limited to reliable, low-risk actions.

Destructive or ambiguous actions should open the app.

## Offline Behavior

Live Activities may continue locally for active timers.

Limitations:

- Sync delayed.
- AI unavailable.
- Cross-device state may lag.

Activity should reconcile when the app reconnects.

## Error States

If activity cannot start:

```text
Live Activity could not start.
```

This should be shown only if user explicitly expected it.

If permission or system setting prevents activity:

```text
Live Activities are off.
```

Action:

- Open Settings.

## Accessibility

Live Activity content must have clear labels.

Example:

```text
Focus session. Study finance. 24 minutes remaining. Paused.
```

Controls need explicit action names.

## Decision Summary

Live Activities should:

- Represent active, time-sensitive Chrono state.
- Support Focus, current task, and routines.
- Provide glanceable progress and limited controls.
- Respect privacy settings.
- Route back into the correct app surface.
- End when no longer relevant.

