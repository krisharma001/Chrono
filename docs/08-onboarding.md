# Onboarding

## Purpose

This document defines Chrono's onboarding experience. Onboarding should help a new user create a useful planning foundation, not merely explain features.

Chrono is a time-centered planner. The first-run experience should gather enough context to make Today useful, configure important preferences, introduce the timeline model, and establish trust around permissions and AI behavior.

Onboarding must remain calm, skippable where possible, and respectful of privacy.

## Onboarding Thesis

Onboarding should turn an empty app into a first useful day.

The best onboarding outcome is not that the user has read about Chrono. It is that Chrono knows enough to help the user plan:

- When their day usually starts and ends.
- What commitments already exist.
- What categories matter.
- How much AI help they want.
- Whether notifications are allowed.
- Whether calendar and reminders can be connected.
- What kind of focus support they want.

The user should finish onboarding with a Today screen that feels alive.

## Onboarding Goals

Onboarding must:

- Explain Chrono's time-first planning model.
- Collect core planning preferences.
- Establish default categories.
- Request permissions contextually.
- Configure AI behavior.
- Configure notification preferences.
- Import calendar events where allowed.
- Create a useful initial Today state.
- Avoid overwhelming the user.
- Allow skipping optional steps.

## Onboarding Entry Points

Onboarding appears after first authentication for new users.

It may also appear in partial form when:

- A user skipped setup and later chooses Complete Setup.
- A major new feature requires configuration.
- A user resets preferences.
- A user imports from another planning app in the future.

Onboarding should be resumable. If the app closes midway, the user should continue where they left off.

## Onboarding Structure

Recommended onboarding sequence:

```text
Welcome To Chrono
  ↓
Planning Style
  ↓
Wake And Sleep
  ↓
Work Or School Schedule
  ↓
Categories
  ↓
Calendar Connection
  ↓
Reminders Connection
  ↓
Notifications
  ↓
AI Preferences
  ↓
Focus Preferences
  ↓
First Plan
  ↓
Today
```

The exact number of screens may be adjusted, but the sequence should preserve the logic: explain, collect schedule context, connect data, configure intelligence, create first plan.

## Step 1: Welcome To Chrono

### Purpose

Introduce Chrono's promise without becoming a marketing page.

### Content

Primary message:

```text
Plan your day around time, not lists.
```

Supporting message:

```text
Chrono combines tasks, calendar events, routines, focus sessions, and AI planning into one calm timeline.
```

Primary action:

```text
Get Started
```

Secondary action if applicable:

```text
Skip Setup
```

Only include Skip Setup if the product can still create a useful default state.

### Design Notes

The welcome screen should show an authentic preview of the Today timeline, not a generic illustration. The user should immediately understand that Chrono is schedule-based.

## Step 2: Planning Style

### Purpose

Understand how much structure the user wants.

### Prompt

```text
How do you like to plan?
```

Options:

- Light plan.
- Balanced day.
- Detailed schedule.
- Let Chrono suggest.

### Behavior

This preference affects:

- AI suggestion frequency.
- Default scheduling density.
- Break insertion.
- Notification defaults.
- Timeline detail level.

If skipped, default to Balanced day.

## Step 3: Wake And Sleep

### Purpose

Define the user's normal planning window.

### Prompt

```text
When does your day usually start and end?
```

Fields:

- Wake time.
- Wind-down or sleep time.

Optional:

- Different weekends.

### Behavior

Chrono uses this to:

- Set default visible timeline range.
- Avoid scheduling too early or too late.
- Suggest morning, afternoon, and evening blocks.
- Understand free time.

Time pickers must support VoiceOver and manual entry.

## Step 4: Work Or School Schedule

### Purpose

Capture major recurring constraints.

### Prompt

```text
Do you have a regular work or school schedule?
```

Options:

- Work schedule.
- School schedule.
- Flexible schedule.
- Not now.

### Work Schedule Path

Ask:

- Work days.
- Start time.
- End time.
- Lunch or break preference if desired.

### School Schedule Path

Ask:

- Class days.
- Typical class windows.
- Option to connect calendar for exact classes.

### Flexible Schedule Path

Ask:

- Preferred focus hours.
- Preferred admin hours.

### Behavior

Chrono uses this to:

- Avoid scheduling conflicts.
- Suggest focus blocks.
- Insert routines.
- Interpret phrases such as "after work" or "before class."

## Step 5: Categories

### Purpose

Create the user's initial organization system.

### Prompt

```text
Choose the areas you plan most often.
```

Default options:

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

### Behavior

User can:

- Select defaults.
- Rename categories.
- Add custom category.
- Choose icons or colors later.

Onboarding should not force detailed customization. It should create a useful starting set.

## Step 6: Calendar Connection

### Purpose

Allow Chrono to plan around existing commitments.

### Pre-Permission Explanation

```text
Connect your calendar so Chrono can plan around classes, meetings, appointments, and events.
```

Supporting:

```text
You can choose which calendars are visible and change this later.
```

Actions:

- Connect Calendar.
- Skip For Now.

### Behavior

If granted:

1. Chrono requests calendar access.
2. Imports available calendars.
3. Shows calendar source selection.
4. User chooses visible calendars.
5. Sync begins.

If denied, Chrono continues with manual planning and shows a Settings path to connect later.

Calendar access should not be bundled silently with Google authentication. The user must understand calendar access as its own permission.

## Step 7: Reminders Connection

### Purpose

Allow Chrono to coordinate with Apple Reminders where supported.

### Pre-Permission Explanation

```text
Connect Reminders to bring existing reminders into your planning timeline.
```

Actions:

- Connect Reminders.
- Skip For Now.

If granted, Chrono can import or reference reminders depending on platform capability and user choice.

If denied, Chrono's internal reminders still work where possible.

## Step 8: Notifications

### Purpose

Configure reminders without overwhelming the user.

### Pre-Permission Explanation

```text
Enable notifications for upcoming tasks, focus sessions, daily planning, and weekly review.
```

Notification options:

- Upcoming tasks.
- Daily planning summary.
- Focus session reminders.
- Weekly review.
- AI suggestions.

### Default Recommendation

Default to:

- Upcoming tasks enabled.
- Focus session reminders enabled.
- Daily summary enabled.
- Weekly review enabled.
- AI suggestions off or quiet by default unless user opts in.

### Denied State

If denied:

```text
Notifications are off. You can still use Chrono, but reminders and Live Activity prompts may be limited.
```

## Step 9: AI Preferences

### Purpose

Set trust boundaries for AI planning.

### Prompt

```text
How should Chrono help with planning?
```

Options:

- Suggest only.
- Preview changes before applying.
- Ask me when days are overloaded.
- Minimal AI.

Recommended default:

```text
Preview changes before applying.
```

### Additional Controls

User may choose whether AI can:

- Estimate durations.
- Suggest schedule changes.
- Break tasks into subtasks.
- Generate daily summaries.
- Generate weekly insights.

Onboarding must make clear that AI will not silently rearrange meaningful schedule data.

## Step 10: Focus Preferences

### Purpose

Configure initial focus behavior.

### Prompt

```text
How do you like to focus?
```

Options:

- Pomodoro.
- Countdown.
- Stopwatch.
- Flow Mode.
- Not sure.

Optional:

- Daily focus goal.
- Preferred session length.
- Break reminders.
- Ambient sound interest.

### Behavior

Chrono uses this to:

- Set default Focus tab state.
- Suggest focus sessions.
- Configure Live Activity behavior.
- Interpret AI scheduling prompts.

## Step 11: First Plan

### Purpose

Turn onboarding data into the initial Today experience.

### Primary Path

1. Chrono summarizes setup.
2. If calendar data exists, Chrono identifies today's fixed events.
3. If no tasks exist, Chrono prompts the user to add first tasks.
4. User may type a few tasks naturally.
5. Chrono offers to place tasks in open time.
6. AI creates a first plan preview if enabled.
7. User applies or skips.
8. User enters Today.

### Example Prompt

```text
Add a few things you want to do today.
```

Placeholder examples:

```text
Study finance for 1 hour
Gym this evening
Call mom after dinner
```

### Success State

Today contains:

- Imported events where available.
- User-created tasks if entered.
- Free time blocks.
- AI summary if enabled.
- Clear next action if still empty.

## Skip Behavior

Onboarding should allow skipping optional steps.

Skippable:

- Work or school schedule.
- Category customization.
- Calendar connection.
- Reminders connection.
- Notifications.
- AI preferences beyond default.
- Focus preferences.
- First plan.

If user skips everything, Chrono should create default categories and route to Today with a useful empty state.

## Permission Recovery

Skipped or denied permissions should be recoverable.

Recovery entry points:

- Settings.
- Calendar empty state.
- AI planning limitation message.
- Notification settings.
- Widget setup.
- Live Activity setup.

Permission recovery should be contextual:

```text
Connect your calendar to plan around existing events.
```

Not:

```text
Permission required.
```

## Onboarding Data Model

Onboarding should produce durable preferences:

- Onboarding completion state.
- Planning style.
- Wake time.
- Sleep time.
- Work or school schedule.
- Category selections.
- Calendar connection state.
- Reminder connection state.
- Notification preferences.
- AI preferences.
- Focus preferences.

It may also create:

- Default categories.
- Initial tasks.
- Initial routines.
- First AI schedule proposal.

## Returning To Onboarding

Users should be able to revisit setup areas from Settings.

Settings entry points:

- Planning Preferences.
- Categories.
- Calendars.
- Notifications.
- AI.
- Focus.

Do not force the full onboarding flow again unless the user explicitly chooses Reset Setup.

## Onboarding Empty States

If calendar import returns no events:

```text
No events found for today.
```

Action:

```text
Add First Task
```

If task entry is skipped:

```text
You can start with a blank timeline.
```

Action:

```text
Open Today
```

If AI is disabled:

```text
Manual planning is ready.
```

Action:

```text
Open Today
```

## Onboarding Error States

Calendar sync failure:

```text
Calendar could not sync right now.
```

Actions:

- Try Again.
- Continue Without Calendar.

Notification permission failure:

```text
Notifications could not be enabled.
```

Actions:

- Try Again.
- Continue.

AI planning failure:

```text
Chrono could not create a plan right now.
```

Actions:

- Try Again.
- Plan Manually.

Onboarding save failure:

```text
Setup could not be saved.
```

Action:

- Retry.

If local state can safely preserve answers, do so.

## Accessibility Requirements

Onboarding must support:

- VoiceOver.
- Dynamic Type.
- Keyboard navigation on iPad.
- Switch Control.
- High contrast.
- Reduce Motion.
- Reduce Transparency.
- Manual time entry alternatives.
- Clear progress indication.
- Accessible permission explanations.

Progress should not rely only on visual dots. VoiceOver should announce step position where useful:

```text
Step 3 of 11, Wake and Sleep.
```

## Motion Requirements

Onboarding transitions should be calm and short.

Use:

- Simple horizontal or fade transitions.
- Light spring motion.
- Avoid excessive parallax.
- Respect Reduce Motion.

Permission prompts should not be preceded by flashy animations. Trust matters more than spectacle.

## Privacy Requirements

Onboarding must explain data use.

For each sensitive area:

- Calendar: used to plan around events.
- Reminders: used to bring reminders into planning.
- Notifications: used to remind at chosen times.
- AI: used to suggest schedules and summarize patterns.
- Location if requested later: used for travel time and location reminders.

Chrono should not ask for HealthKit, Location, Apple Music, or other sensitive permissions during first onboarding unless the user chooses a feature that needs them.

## Success Metrics

Onboarding succeeds when:

- Users reach Today quickly.
- Users understand the timeline model.
- Users connect calendar when they see value.
- Users configure AI trust level.
- Users do not feel trapped by permissions.
- Users create or see a useful first plan.
- Users can skip without breaking the product.

## Decision Summary

Chrono onboarding should:

- Configure the planning system, not just introduce features.
- Preserve calm and trust.
- Ask for permissions contextually.
- Collect wake, sleep, schedule, category, AI, notification, and focus preferences.
- Create a useful initial Today state.
- Allow optional steps to be skipped.
- Route cleanly into the core app.
- Remain accessible, recoverable, and privacy-conscious.

