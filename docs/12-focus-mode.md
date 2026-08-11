# Focus Mode

## Purpose

Focus Mode is Chrono's execution environment. It helps the user work on one thing with reduced distraction, clear task context, visible time, optional ambience, and thoughtful recovery when a session ends.

Focus Mode is not just a timer. It is the place where a scheduled plan becomes action.

The user should feel:

- I know exactly what I am working on.
- I know how much time I have.
- I can pause, adjust, or stop without friction.
- Chrono is protecting my attention, not pressuring me.
- When I finish, the rest of my schedule remains coherent.

## Focus Thesis

Focus starts from the plan.

Most focus timers are detached from the user's schedule. Chrono should be different. When the user starts focus from a task, Chrono should already understand:

- The selected task.
- Planned duration.
- Remaining time before the next commitment.
- Whether the task is overdue.
- Whether the task has subtasks.
- Whether the session may conflict with another item.
- Whether the user usually needs breaks.

Focus should feel like the timeline becoming quiet around one task.

## Entry Points

Users can start Focus from:

- Today active task.
- Any scheduled task card.
- Task Editor.
- Calendar item.
- Focus tab.
- Floating action button.
- Widget.
- Live Activity.
- Dynamic Island.
- Siri Shortcut.
- Apple Watch.

All entry points should route into the same Focus session model.

## Focus Modes

Chrono should support:

- Countdown.
- Pomodoro.
- Stopwatch.
- Custom.
- Flow Mode.

### Countdown

User works for a fixed duration.

Sources:

- Task duration.
- User-selected preset.
- AI-suggested duration.

### Pomodoro

Default pattern:

```text
25 min work
5 min break
20 min long break after 4 sessions
```

All values should be customizable.

### Stopwatch

Timer counts upward until user stops.

Best for open-ended work.

### Custom

User sets custom work and break lengths.

### Flow Mode

Flow Mode continues until the user stops or Chrono gently suggests a break.

AI or deterministic rules may suggest:

- Take a break.
- Check next event.
- Wrap up soon.
- Continue if schedule allows.

Flow Mode must not interrupt aggressively.

## Focus Screen Anatomy

Default structure:

```text
Safe Area
  ↓
Focus Header
  ↓
Current Task Card
  ↓
Timer
  ↓
Session Context
  ↓
Ambient Controls
  ↓
Bottom Session Controls
```

In compact states, secondary sections may collapse.

In active deep focus, navigation should disappear or recede.

## Entering Focus

### Transition

When starting from Today or Calendar:

- Selected task card expands.
- Surrounding schedule fades or recedes.
- Background becomes quieter.
- Timer appears.
- Navigation recedes.

The transition should communicate continuity: the user did not enter a separate app; the current task became the focus environment.

Reduce Motion should replace the shared transition with a simple fade or slide.

### Pre-Start Check

Before starting, Chrono may show warnings:

```text
You have 18 minutes before your next event.
```

```text
This task is scheduled for 45 minutes. Start a 45-minute timer?
```

```text
This task has no duration. Choose a focus length.
```

Warnings should help, not block unless a serious conflict exists.

## Focus Header

Header content:

- Exit or minimize control.
- Task or session title.
- Pause/resume state.
- More menu.

Optional:

- Current time.
- Next event countdown.
- Focus mode label.

Header should be minimal during an active session.

## Current Task Card

The current task card anchors the session.

Content:

- Task title.
- Category.
- Priority where relevant.
- Planned duration.
- Remaining time.
- Next scheduled item.
- Subtask progress if present.
- Notes shortcut.

If no task is selected:

```text
Choose a task to begin focusing.
```

Actions:

- Choose task.
- Start custom timer.
- Start Flow Mode.

## Timer

The timer is the visual center of Focus.

Timer should show:

- Remaining time or elapsed time.
- Progress ring or equivalent.
- Mode label.
- Pause/resume state.

Timer values should use tabular numbers.

Example:

```text
24:16
Deep Work
```

### Timer Ring

The ring should be smooth and readable.

It should not create excessive battery drain.

Color may reflect progress subtly, but should not rely on color alone.

## Session Controls

Primary controls:

- Pause.
- Resume.
- End.

Secondary controls:

- Add 5 minutes.
- Add 10 minutes.
- Skip break.
- Complete task.
- Reschedule remaining.
- Change ambience.

Controls should be reachable and large enough for comfortable use.

Destructive or disruptive actions require clarity:

- End session.
- Discard session.
- Complete task.

## Ambient Controls

Ambient controls are optional and should never distract from the task.

Possible ambience:

- Rain.
- Forest.
- Coffee Shop.
- Ocean.
- White Noise.
- Brown Noise.
- Library.
- Fireplace.

Ambient controls appear as a horizontal carousel or compact sheet.

Each option should show:

- Name.
- Icon or waveform.
- Playing state.
- Volume control if needed.

Audio should be off by default unless user preference says otherwise.

## Focus Scenes

Focus scenes provide visual mood.

Scene examples:

- Minimal White.
- Dark Glass.
- Morning Sky.
- Ocean.
- Forest.
- Aurora.
- Midnight.
- Paper.

Scenes should move subtly if animated. They must preserve timer and text legibility.

Reduce Motion should make scenes static.

Reduce Transparency should remove glass dependency.

## Music Integration

Future integrations may support:

- Apple Music.
- Spotify if available.
- System now playing controls.

Users may link playlists to categories:

```text
Study -> Lo-Fi Playlist
Workout -> High Energy Playlist
```

Music integration is optional and should not be required for Focus.

## AI Coach

The AI coach appears sparingly.

Appropriate suggestions:

```text
You usually focus longer in the morning.
```

```text
Wrap up in 10 minutes to stay on schedule.
```

```text
Take a short break after this session.
```

The AI coach should not interrupt typing, reading, or deep work.

AI coach surfaces:

- Small chip.
- Dismissible card.
- Post-session note.

Actions:

- Dismiss.
- Explain.
- Apply suggestion.

## Break Experience

Breaks should feel restorative.

Break screen may include:

- Countdown.
- Breathing animation.
- Stretch suggestion.
- Water reminder.
- Walk suggestion.
- Next work session preview.

Breaks should not become moralizing.

Good:

```text
Take 5 minutes. Your next session starts after the break.
```

Avoid:

```text
You need this break because your productivity is dropping.
```

## Session Completion

When a session ends, Chrono should summarize and help preserve schedule coherence.

Summary may include:

- Focus duration.
- Planned vs actual duration.
- Task progress.
- Completed subtasks.
- Interruptions if tracked.
- Next scheduled item.

User choices:

- Complete task.
- Keep task open.
- Reschedule remaining work.
- Add note.
- Start another session.
- Return to Today.

If task was completed:

- Update task status.
- Update Today.
- Update Insights.
- End Live Activity.

## Early Exit

If the user ends early:

Chrono should ask:

```text
What should happen to the remaining work?
```

Options:

- Keep task scheduled.
- Reschedule remaining.
- Mark complete.
- End without changes.

If remaining work overlaps future commitments, Chrono should suggest schedule recovery.

## Focus Journal

After a session, optional reflection may appear.

Prompts:

- What went well?
- What distracted you?
- Energy level?
- Mood?
- Notes for next time?

Journal should be optional and configurable.

AI may summarize trends over time if enabled.

## Session Score

Chrono may calculate a session score, but it must avoid shame.

Inputs may include:

- Completion.
- Duration.
- Planned vs actual time.
- Interruptions.
- Break quality.
- Task progress.

If used, score should be framed constructively:

```text
Strong session
```

Not:

```text
Poor productivity
```

Session score may be deferred from v1 if it risks feeling judgmental.

## Focus History

Focus history stores completed sessions.

Each entry may include:

- Task.
- Category.
- Date.
- Start time.
- End time.
- Duration.
- Mode.
- Completion state.
- Notes.
- Energy or mood if provided.

Focus history feeds Insights.

## Streaks And Goals

Focus may support goals:

- Focus 2 hours today.
- Complete 4 Pomodoros.
- Study 3 subjects.
- Read 50 pages.

Streaks may include:

- Daily focus.
- Weekly focus.
- Longest streak.
- Current streak.

Streaks should be subtle. They should encourage continuity without creating guilt.

## Live Activity

Active Focus should support Live Activity where available.

Live Activity content:

- Task title.
- Remaining time.
- Progress ring.
- Pause/resume control where supported.
- End control where appropriate.

Privacy settings should control how much task detail appears on Lock Screen.

## Dynamic Island

Dynamic Island states:

Compact:

- Progress indicator.
- Current activity icon.

Expanded:

- Task title.
- Timer.
- Pause/resume.
- End.

Tapping routes to active Focus session.

## Apple Watch

Apple Watch Focus controls:

- Start.
- Pause.
- Resume.
- Complete task.
- End session.
- See remaining time.
- See next task.

Apple Watch is a companion control surface, not a full focus configuration environment.

## Notifications During Focus

Chrono should protect attention during Focus.

Possible behaviors:

- Silence non-essential Chrono notifications.
- Allow calendar alarms.
- Allow next-event warnings.
- Allow break and completion alerts.

The app should respect system Focus modes and user notification preferences.

## Offline Behavior

Focus should work offline where possible.

Offline allowed:

- Start local focus session.
- Pause/resume.
- End session.
- Save local session.
- Complete local task.

Offline limited:

- AI coach.
- Cross-device sync.
- Some Live Activity updates.
- Music integrations requiring network.

Pending focus records should sync later.

## Accessibility

Focus must support:

- VoiceOver.
- Dynamic Type.
- Reduce Motion.
- Reduce Transparency.
- High Contrast.
- Haptic-only alerts where appropriate.
- Large controls.
- Clear timer announcements.

Timer VoiceOver example:

```text
24 minutes 16 seconds remaining. Study finance. Paused.
```

Controls must have explicit labels:

- Pause Focus.
- Resume Focus.
- End Session.
- Add 10 Minutes.
- Complete Task.

## Motion

Motion should make Focus feel calm.

Allowed:

- Task card expansion into Focus.
- Timer ring progress.
- Subtle scene movement.
- Soft control transitions.
- Break transition.

Avoid:

- Constant energetic animation.
- Distracting particle effects.
- Excessive pulsing.
- Motion that competes with work.

Reduce Motion should simplify all non-essential movement.

## Haptics

Focus haptics:

- Start: medium.
- Pause: light.
- Resume: light.
- Complete: success.
- Break start: soft pulse.
- End: medium.
- Conflict warning: warning.

Haptics should be configurable and respect system settings.

## Performance

Focus must be efficient.

Targets:

- Timer updates reliably.
- No dropped frames in core timer.
- Minimal battery impact.
- Background timing remains accurate.
- Live Activity updates remain consistent.
- Ambient scenes do not drain excessive battery.

## Focus Review Checklist

Use this checklist when evaluating Focus:

- Does Focus start naturally from a task?
- Is the current task clear?
- Is remaining time clear?
- Are controls reachable and obvious?
- Does the environment reduce distraction?
- Does ending focus handle remaining work?
- Does Focus update Today and Insights?
- Are Live Activity and Dynamic Island privacy-safe?
- Does Focus work offline?
- Does it support accessibility and reduced motion?

## Decision Summary

Focus Mode should:

- Be an execution environment, not just a timer.
- Start from tasks, schedule, widgets, Live Activities, Siri, and Apple Watch.
- Support Countdown, Pomodoro, Stopwatch, Custom, and Flow Mode.
- Show task context, timer, next commitment, and session controls.
- Provide optional ambience and scenes without distraction.
- Use AI coaching sparingly.
- Handle breaks, early exit, completion, and remaining work.
- Feed Focus History and Insights.
- Support Live Activities, Dynamic Island, and Apple Watch.
- Remain calm, accessible, privacy-conscious, offline-aware, and battery-conscious.

