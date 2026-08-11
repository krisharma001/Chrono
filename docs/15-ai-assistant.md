# AI Assistant

## Purpose

The AI Assistant is Chrono's planning intelligence layer. It helps users capture tasks, estimate durations, schedule work, resolve conflicts, recover disrupted days, understand patterns, and improve routines.

The AI Assistant is not the product's main interface. Chrono is still a planner, calendar, timeline, and focus environment. AI should appear where it reduces planning effort and improves clarity.

## AI Thesis

AI in Chrono should be helpful, explainable, restrained, and reversible.

The user owns the plan. AI assists.

AI must not silently rearrange meaningful schedule data. It should propose, preview, explain, and allow undo.

## AI Capabilities

Chrono's AI Assistant may support:

- Natural language task capture.
- Duration estimation.
- Category suggestion.
- Priority suggestion.
- Schedule generation.
- Free time discovery.
- Conflict resolution.
- Subtask generation.
- Routine suggestion.
- Recovery planning.
- Focus coaching.
- Daily summaries.
- Weekly insights.
- Planning accuracy observations.

Each capability should be available through context, not forced into a single chat-first experience.

## AI Surfaces

AI may appear in:

- Today Summary Card.
- Quick Add.
- Task Editor.
- Calendar suggestions.
- Conflict Resolver.
- Focus coach.
- Insights.
- Weekly Review.
- Onboarding preferences.
- Settings.

AI should be visually recognizable but not dominant.

## AI Interaction Model

AI interactions fall into four levels.

### Level 1: Passive Observation

AI summarizes or observes without changing data.

Example:

```text
Your afternoon is tightly packed.
```

### Level 2: Suggestion

AI suggests a possible action.

Example:

```text
Move reading to 7 PM?
```

### Level 3: Preview

AI shows a proposed schedule change before applying.

Example:

```text
Move Assignment Draft from 4 PM to 10 AM.
Add 15 min break at 2:30 PM.
Leave Budget Review unscheduled.
```

### Level 4: Applied Change

User confirms and Chrono changes data.

Every Level 4 change should support undo where feasible.

## Natural Language Capture

AI should parse input such as:

```text
Gym tomorrow at 7
Study finance tonight for 90 minutes
Call mom after dinner
Every weekday at 8 meditate
Finish presentation before Monday
```

Extract:

- Title.
- Date.
- Time.
- Duration.
- Deadline.
- Category.
- Priority if implied.
- Recurrence.
- Location if present.

If ambiguous, ask only the missing detail.

## Schedule My Day

AI can create a daily schedule proposal.

Inputs:

- Existing events.
- Scheduled tasks.
- Inbox tasks.
- Deadlines.
- Priorities.
- Categories.
- User wake/sleep window.
- Work or school schedule.
- Focus preferences.
- Break preferences.

Output:

- Proposed scheduled tasks.
- Suggested breaks.
- Items left unscheduled.
- Conflicts avoided.
- Explanation.

The proposal must be previewed before applying.

## Conflict Resolution

AI can help resolve conflicts.

Conflict types:

- Task overlaps task.
- Task overlaps event.
- Travel time overlap.
- Overloaded day.
- Deadline risk.

AI options:

- Move task.
- Shorten task.
- Split task.
- Move lower-priority item.
- Keep conflict.

AI must explain constraints, especially read-only events.

## Recovery Planning

When a day slips, AI should help repair it.

Prompt:

```text
Replan the rest of today.
```

AI should:

- Preserve fixed events.
- Prioritize critical tasks.
- Move flexible tasks.
- Suggest shorter sessions.
- Leave impossible work unscheduled.

AI should be honest when capacity is insufficient.

## Task Assistance

In Task Editor, AI may offer:

- Estimate duration.
- Break into subtasks.
- Improve title.
- Suggest category.
- Suggest best time.
- Detect deadline risk.

AI suggestions should be optional and dismissible.

## Focus Coach

AI coach should appear sparingly during Focus.

Appropriate:

```text
Wrap up in 10 minutes to stay on schedule.
```

```text
Take a short break after this session.
```

Avoid:

```text
Your productivity is dropping.
```

Focus coaching must not interrupt deep work aggressively.

## Insights AI

AI may summarize patterns:

```text
Study tasks were most reliable before noon.
```

```text
Meetings pushed admin work into the evening three times this week.
```

Insights must be grounded in visible data and should disclose low confidence.

## AI Settings

Users must be able to control AI behavior.

Settings:

- AI enabled.
- Natural language parsing.
- Duration estimates.
- Schedule suggestions.
- Daily summaries.
- Weekly insights.
- Focus coach.
- Preview before applying.
- Minimal AI mode.

Default behavior should be:

```text
Preview changes before applying.
```

## Privacy Requirements

AI uses sensitive planning data. Chrono must explain what data is used and why.

Rules:

- Do not expose private schedule details unnecessarily.
- Do not infer sensitive traits.
- Do not make medical, legal, or psychological claims.
- Do not send data to AI when AI is disabled.
- Allow users to disable AI-generated insights and suggestions.

## Error States

AI unavailable:

```text
AI planning is unavailable right now.
```

Actions:

- Try Again.
- Plan Manually.

Low confidence:

```text
I am not sure where this belongs.
```

Actions:

- Choose Time.
- Add to Inbox.

Insufficient capacity:

```text
There is not enough time today for every task.
```

Actions:

- Keep critical tasks.
- Move flexible tasks.

## Accessibility

AI surfaces must support:

- VoiceOver labels.
- Clear action names.
- Dynamic Type.
- Keyboard navigation.
- Non-color AI markers.

AI proposal VoiceOver example:

```text
AI schedule proposal. Moves three tasks, adds one break, leaves two tasks unscheduled.
```

## Decision Summary

The AI Assistant should:

- Be contextual, not dominant.
- Suggest, preview, explain, and undo.
- Help with capture, scheduling, conflict resolution, recovery, focus, and insights.
- Respect privacy and user control.
- Avoid unsupported inference and guilt language.
- Remain optional and configurable.

