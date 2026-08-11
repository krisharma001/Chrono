# Insights

## Purpose

Insights is Chrono's reflection and learning surface. It helps users understand how their time is actually used, how realistic their plans are, when they focus best, which categories dominate their schedule, what keeps slipping, and how to plan better.

Insights should not feel like judgment. It should feel like a calm review of patterns the user can act on.

The user should leave Insights thinking:

- I understand where my time went.
- I can see what worked.
- I know what to adjust next.
- Chrono is helping me improve the system, not blaming me.

## Insights Thesis

Insights should answer questions, not display charts for their own sake.

Every insight should connect to a useful planning decision:

- Should I move this routine?
- Should I protect more focus time?
- Am I overloading certain days?
- Which tasks should be smaller?
- When am I most likely to finish deep work?
- What kind of work keeps slipping?

Insights should make future planning better.

## Scope

Insights may include:

- Daily review.
- Weekly review.
- Time allocation.
- Category distribution.
- Completion trends.
- Focus analytics.
- Planning accuracy.
- Routine consistency.
- Slipped tasks.
- Best focus windows.
- AI observations.

Insights should not become:

- A dense executive dashboard.
- A gamified productivity scoreboard.
- A shame surface.
- A replacement for Today.
- A general business analytics product.

## Information Sources

Insights derives from:

- Scheduled tasks.
- Completed tasks.
- Calendar events.
- Focus sessions.
- Routines.
- Breaks.
- Rescheduling actions.
- Missed or skipped tasks.
- Category metadata.
- Priority metadata.
- User preferences.
- Optional focus journal entries.
- AI-generated summaries where enabled.

Insights should avoid requiring duplicate manual tracking.

## Primary Questions

Insights should be organized around questions.

Core questions:

- Where did my time go?
- What did I complete?
- What did I keep moving?
- When did I focus best?
- Which categories took the most time?
- How accurate were my estimates?
- Which days were overloaded?
- Which routines are working?
- What should I adjust next week?

This question-based structure should guide card and chart design.

## Insights Screen Anatomy

Default structure:

```text
Safe Area
  ↓
Header
  ↓
Period Selector
  ↓
Summary Cards
  ↓
Question-Based Sections
  ↓
AI Observations
  ↓
Recommended Adjustments
```

Insights should support daily, weekly, monthly, and custom ranges over time. V1 may focus on daily and weekly.

## Header

Header should show:

- Insights title.
- Current period.
- Search or filter if needed.
- Export/share in future.

Insights should not use an overly dramatic dashboard header. It should feel like a thoughtful review.

## Period Selector

Supported periods:

- Today.
- This Week.
- This Month.
- Custom range.

V1 may prioritize:

- Daily.
- Weekly.

Period changes should update summaries, charts, and AI observations.

## Daily Review

Daily Review answers:

- What happened today?
- What is left?
- What should move?
- What pattern should I notice?

Content:

- Completed tasks.
- Planned tasks.
- Missed or overdue tasks.
- Focus time.
- Free time used.
- Category breakdown.
- Most productive window.
- End-of-day AI note if enabled.

Daily Review may appear:

- In Insights.
- As an end-of-day prompt.
- After completing the final major task.

Tone should be supportive.

Example:

```text
You completed 5 of 7 planned tasks. The two remaining tasks both needed more than one hour, and your afternoon had no open focus block.
```

## Weekly Review

Weekly Review is one of Chrono's most important reflection experiences.

It answers:

- Where did the week go?
- What was completed?
- What slipped repeatedly?
- When did focus happen?
- What should change next week?

Content:

- Total planned time.
- Completed task count.
- Focus hours.
- Category distribution.
- Routine consistency.
- Planning accuracy.
- Slipped tasks.
- Best focus windows.
- AI recommendations.

Weekly Review should include planning actions:

- Move routine.
- Protect focus block.
- Reduce overload.
- Reschedule recurring task.
- Adjust default duration.
- Create routine.

Recommendations should preview changes before applying.

## Time Allocation

Time allocation shows how scheduled and completed time was distributed.

Breakdown dimensions:

- Category.
- Task type.
- Calendar source.
- Focus vs meetings.
- Planned vs unplanned.

Chart types may include:

- Stacked bars.
- Donut charts if legible.
- Timeline summaries.
- Horizontal category bars.

Charts must not rely only on color. Labels and values must be readable.

## Category Insights

Category insights answer:

- Which areas consumed the most time?
- Which categories were completed reliably?
- Which categories slipped?
- Which categories received focus time?

Example:

```text
Study took 7 hours this week, but most sessions happened after 8 PM.
```

Action:

```text
Move study blocks earlier next week.
```

## Completion Trends

Completion trends show how much planned work was completed.

Metrics:

- Tasks completed.
- Tasks planned.
- Tasks skipped.
- Tasks moved.
- Tasks overdue.

Completion should not become a harsh score. It should identify planning realism.

Better framing:

```text
Your plan was 82% completed.
```

With explanation:

```text
Most missed tasks were scheduled after long meetings.
```

Avoid:

```text
You failed 18% of your plan.
```

## Planning Accuracy

Planning accuracy compares estimated duration with actual duration where data exists.

Sources:

- Completed task timing.
- Focus sessions.
- Manual actual duration.
- Start/end adjustments.

Insights:

```text
Reading tasks usually take 20 minutes longer than planned.
```

```text
Admin tasks are often completed faster than estimated.
```

Actions:

- Adjust default duration.
- Update recurring task estimate.
- Let Chrono use this pattern for suggestions.

Planning accuracy must be careful. Actual duration data may be incomplete.

## Focus Analytics

Focus analytics summarizes Focus Mode usage.

Metrics:

- Total focus time.
- Average session length.
- Longest session.
- Sessions by category.
- Best focus time of day.
- Break adherence.
- Flow Mode usage.
- Focus completion rate.

Example:

```text
Your strongest focus window was 9-11 AM.
```

Action:

```text
Protect mornings for deep work.
```

Focus analytics should not imply medical or psychological conclusions.

## Routine Consistency

Routine insights show whether repeated patterns are working.

Metrics:

- Routine completion.
- Skipped occurrences.
- Best days.
- Slipping times.
- Average start time.

Example:

```text
Your morning routine was completed 4 of 5 weekdays.
```

Action:

```text
Move Friday routine 30 minutes later.
```

## Slipped Tasks

Slipped tasks are tasks repeatedly moved, delayed, or missed.

Chrono should surface them because they reveal planning mismatch.

Example:

```text
Budget review moved 3 times this week.
```

Possible reasons:

- Duration too long.
- Scheduled at low-energy time.
- Not important.
- Needs to be broken down.
- Blocked by another task.

Actions:

- Break into subtasks.
- Shorten.
- Reschedule.
- Lower priority.
- Delete.

## Overload Detection

Chrono should identify overloaded days or periods.

Signals:

- Too much planned duration.
- No breaks.
- Too many context switches.
- Many high-priority tasks.
- Repeated overdue items.
- Back-to-back events.

Example:

```text
Tuesday was overloaded: 8.5 hours planned between 9 AM and 6 PM with no break longer than 15 minutes.
```

Actions:

- Rebalance next Tuesday.
- Add protected break.
- Move low-priority tasks.

## AI Observations

AI observations should be concise and grounded in visible data.

Good:

```text
You complete study tasks more consistently before noon.
```

Good:

```text
Meetings often push admin work into the evening.
```

Good:

```text
Your recurring workout is more reliable when scheduled after 6 PM.
```

Avoid:

```text
You are bad at planning.
```

Avoid:

```text
Your motivation is low.
```

AI should not infer sensitive traits.

## Recommendations

Insights should include actionable recommendations.

Recommendation types:

- Adjust routine time.
- Protect focus block.
- Change default duration.
- Move recurring task.
- Add break.
- Split large task.
- Reduce overloaded day.
- Schedule weekly review.

Recommendations must preview changes before applying.

## Data Confidence

Insights should be honest about data quality.

Low data example:

```text
Chrono needs a few more completed focus sessions before identifying your best focus window.
```

Partial data example:

```text
Calendar events are included, but task completion history is limited this week.
```

Do not overstate conclusions from limited history.

## Privacy

Insights may reveal sensitive behavioral patterns. They must be handled carefully.

Requirements:

- Do not expose sensitive task titles in shared exports without user control.
- Do not make medical, mental health, or personality claims.
- Do not show private calendar details in widgets by default.
- Let users disable AI-generated insights.
- Respect data deletion and export settings.

## Empty States

New user:

```text
Insights will appear as you plan and complete tasks.
```

Actions:

- Plan Today.
- Start Focus.

No focus data:

```text
Start a focus session to see focus patterns.
```

No completed tasks:

```text
Complete tasks to build your daily review.
```

AI disabled:

```text
AI observations are off. Your deterministic summaries are still available.
```

## Loading States

Insights may load progressively:

1. Deterministic summaries.
2. Charts.
3. AI observations.
4. Recommendations.

AI observations should not block the rest of Insights.

Skeletons should preserve card and chart structure.

## Error States

AI unavailable:

```text
AI observations are unavailable right now.
```

Fallback:

- Show deterministic insights.

Data sync error:

```text
Some recent activity has not synced yet.
```

Action:

- Retry Sync.

Chart error:

```text
This chart could not load.
```

Action:

- Try Again.

## Accessibility

Insights must be accessible.

Requirements:

- Charts must have textual summaries.
- Data tables or accessible descriptions must exist where needed.
- Color must not be the only category cue.
- Dynamic Type must not break cards.
- VoiceOver should announce chart purpose and key values.
- Reduce Motion should simplify chart transitions.

Chart VoiceOver example:

```text
Category time chart. Study: 7 hours. Work: 5 hours. Fitness: 3 hours.
```

Insight card example:

```text
Observation. You completed focus tasks most often before noon. Action available: protect morning focus block.
```

## Motion

Insights motion should be subtle.

Allowed:

- Count-up values.
- Chart entrance.
- Card transitions.
- Period change animation.

Avoid:

- Overly animated dashboards.
- Constant chart movement.
- Gamified celebration loops.

Reduce Motion should remove count-up and chart animation.

## Performance

Insights should not slow the app.

Requirements:

- Compute summaries efficiently.
- Cache expensive aggregations where appropriate.
- Load AI observations separately.
- Avoid blocking navigation.
- Handle long user histories.

## Insights Review Checklist

Use this checklist when evaluating Insights:

- Does every chart answer a real user question?
- Are recommendations actionable?
- Is the tone supportive?
- Are AI observations grounded and reversible?
- Are low-confidence insights labeled?
- Are charts accessible without color alone?
- Does Insights avoid becoming a shame surface?
- Does it connect back to planning improvements?
- Does it load without blocking the app?

## Decision Summary

Insights should:

- Help users understand time, completion, focus, categories, routines, overload, and planning accuracy.
- Be organized around questions.
- Use AI carefully and transparently.
- Provide actionable recommendations with previews.
- Avoid guilt, unsupported inference, and dense dashboard noise.
- Support daily and weekly review.
- Remain accessible, privacy-conscious, and performant.

