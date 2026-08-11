# Design Principles

## Purpose

This document defines the design principles that govern Chrono. These principles sit between the product vision and the detailed design system. They explain how the product should make decisions when multiple good options compete.

Chrono is a planner, but it is also a daily companion. The design must support repeated use, low cognitive load, quick correction, and trust. It should feel polished without becoming decorative, intelligent without becoming intrusive, and structured without becoming rigid.

Every future document should align with these principles. If a screen, component, interaction, AI behavior, or platform integration violates these principles, the design should be reconsidered before implementation.

## Principle 1: Time Is The Primary Material

Chrono is designed around time, not lists.

Most task managers treat time as metadata. A task can have a title, description, priority, tag, project, due date, checklist, and reminder while still having no place in the day. That creates a false sense of organization. The user has captured intention, but not capacity.

Chrono must invert that model. Time is not an optional attribute. Time is the canvas.

The user should understand a task through its relationship to:

- Start time.
- End time.
- Duration.
- Free time around it.
- Adjacent commitments.
- Calendar conflicts.
- Energy level if known.
- Focus requirements.
- Rescheduling cost.

The interface should consistently ask, implicitly or explicitly:

> Where does this fit in your day?

### Practical Requirements

Scheduled work should be visually represented as an occupied region of time. The user should not need to open details to understand that a task consumes 30 minutes, 2 hours, or the entire afternoon.

Unscheduled work should be clearly differentiated. Inbox items are not failures; they are tasks that have not yet been given time. The product should make this distinction without shaming the user.

Calendar events and tasks should appear in a shared time model. The app should not force the user to think, "This is in my calendar, but this is in my task list." Both consume time. Both shape the day.

Focus sessions should emerge from scheduled time. A focus timer detached from the timeline is less useful than a focus session that understands what the user planned, what comes next, and whether the session is slipping.

### Anti-Patterns

Do not design primary experiences around flat task lists when a time-based representation would be more helpful.

Do not bury duration inside detail screens.

Do not allow AI planning to create schedules that ignore realistic time capacity.

Do not use due dates as a substitute for planned time. A due date answers when something is owed, not when it will be done.

## Principle 2: Calm Is A Functional Requirement

Chrono should make planning feel lighter, not louder.

Productivity software often tries to motivate through pressure: streaks, badges, red counters, urgent banners, aggressive notifications, crowded dashboards, and guilt-heavy language. Chrono should avoid that posture.

Calm is not aesthetic minimalism for its own sake. Calm is a functional requirement because planning already carries anxiety. The user may open Chrono when they feel behind, overloaded, uncertain, distracted, or tired. The interface should help them regain orientation.

Chrono should feel like a steady workspace.

### Practical Requirements

Use visual hierarchy to clarify, not to dramatize. The current task should be obvious, but it should not dominate the whole screen unless the user enters Focus mode.

Use color sparingly. Category color should act as an accent and recognition aid, not as a large saturated background for every item.

Use AI suggestions sparingly. A suggestion is valuable when it appears at the right moment. A constant stream of advice becomes noise.

Use completion feedback that is satisfying but restrained. A subtle shimmer, check morph, card compression, and success haptic are appropriate. Confetti should not be a default pattern.

Use notifications conservatively. Notifications should protect the user's plan, not constantly remind them that the app exists.

### Tone Requirements

Chrono's voice should be concise, specific, and respectful.

Good:

```text
You have 45 minutes free before your next event.
```

Good:

```text
This afternoon is tightly packed. Move one task or shorten a session.
```

Good:

```text
Your 2 PM task may overlap with travel time.
```

Avoid:

```text
You are falling behind.
```

Avoid:

```text
Crush your goals today.
```

Avoid:

```text
Your productivity score is poor.
```

### Anti-Patterns

Do not use guilt as motivation.

Do not overuse red. Reserve it for destructive actions, critical conflicts, urgent overdue states, and accessibility-safe alerts.

Do not create dashboards that show more metrics than a user can act on.

Do not let AI commentary crowd out the user's actual schedule.

## Principle 3: The Plan Must Be Easy To Change

A plan that cannot change is not a useful plan.

Chrono should assume that days shift. Tasks take longer than expected. Meetings move. Energy changes. A user may need to delay one item, compress another, abandon a third, or recover an entire afternoon.

The product should not treat change as failure. It should treat change as normal planning behavior.

### Practical Requirements

Direct manipulation should be the primary way to change scheduled time:

- Drag to move.
- Resize to change duration.
- Swipe to complete or dismiss.
- Long press to lift.
- Drop into a free slot.
- Pull unfinished work into tomorrow.
- Split work into multiple sessions.

The app should preserve user confidence during change. When the user drags a task, the destination time should be visible. Nearby items should respond. Conflicts should be previewed before the user commits.

Changes should be reversible. Undo should be available after schedule-changing actions, especially AI-applied changes and destructive actions.

When a task becomes overdue, the app should offer recovery options rather than simply marking it as a problem.

Example recovery actions:

- Start now.
- Delay 30 minutes.
- Move to next free slot.
- Reschedule tomorrow.
- Shorten duration.
- Split into two sessions.
- Leave in Inbox.

### Anti-Patterns

Do not make rescheduling require opening a full editor every time.

Do not punish users for moving tasks.

Do not hide conflicts until after a change is saved.

Do not make AI rescheduling irreversible.

## Principle 4: Capture Should Be Faster Than Memory Decay

People often open a planner because they are trying not to forget something. Capture must be immediate enough that the user can record an intention before it disappears.

The target for simple task capture is under 5 seconds.

Chrono should support both natural language and touch-first creation. The fastest path should not require the user to fill out a form.

### Practical Requirements

The floating action button should be reachable from primary surfaces. It should provide fast creation for tasks, events, routines, reminders, focus sessions, and notes.

Natural language quick add should understand common phrases:

```text
Gym tomorrow at 7
Call mom after work
Study finance tonight for 90 minutes
Meeting with Alex Friday at 4
Read for 30 minutes before bed
Submit assignment by Monday
Every weekday at 8 meditate
```

The parser should extract likely values and ask only for missing information when necessary.

If the user types "Gym tomorrow", Chrono should not open a full form by default. It should ask a targeted follow-up if needed:

```text
Morning, afternoon, or evening?
```

For advanced users, the full editor must still be available. Speed should not remove depth.

### Anti-Patterns

Do not force every task through the same full editor.

Do not ask for category, priority, recurrence, notes, and location when the user only wants to capture a simple task.

Do not require AI parsing for manual task creation. AI should accelerate capture, not become a dependency.

## Principle 5: Intelligence Must Be Explainable And Reversible

Chrono's AI features should make planning easier without making the product feel unpredictable.

The user should always understand what the AI is proposing, why it is proposing it, and what will change if they accept.

AI should feel like a thoughtful assistant standing beside the user, not an invisible system rearranging the day in the background.

### Practical Requirements

AI may suggest:

- Best time slots.
- Duration estimates.
- Schedule changes.
- Conflict resolutions.
- Breaks.
- Task ordering.
- Subtasks.
- Routines.
- Weekly adjustments.

When AI proposes meaningful schedule changes, the app should show a preview before applying them.

The preview should include:

- Items that will be created.
- Items that will be moved.
- Items that will be shortened.
- Items that will remain unscheduled.
- Conflicts that will be resolved.
- Tradeoffs.
- A concise reason.

Every AI-applied schedule change should support undo.

AI-generated content should be marked until the user accepts or edits it. The marking should be subtle, not visually stigmatizing.

### Example

If the user asks:

```text
Plan my day around my classes and leave one hour for the gym.
```

Chrono should not silently write to the calendar.

It should propose:

```text
I found three class blocks, two free study windows, and one evening gym slot.
```

Then show a preview:

```text
9:00-10:15 AM   Economics class
10:30-11:30 AM  Finance reading
1:00-2:15 PM    Statistics class
3:00-4:30 PM    Assignment draft
6:30-7:30 PM    Gym
```

The user can apply, modify, or cancel.

### Anti-Patterns

Do not silently change user-created tasks.

Do not present AI suggestions as facts when they are guesses.

Do not use vague reasoning like "optimized for productivity." Explain the actual reason, such as free time, deadline proximity, energy preference, or conflict avoidance.

Do not make AI the only way to complete a workflow.

## Principle 6: One Schedule, Many Views

Today, Calendar, Focus, widgets, Live Activities, and Insights should all read from the same conceptual schedule.

The product should avoid separate systems for tasks, events, focus sessions, reminders, and analytics. Separation can exist internally where needed, but the user experience should feel unified.

### Practical Requirements

The Today timeline and Calendar views must show the same scheduled items. Moving a task in Calendar should update Today. Dragging a task in Today should update Calendar.

Focus mode should create or update focus session records tied to the relevant task when possible.

Insights should derive from actual completed tasks, focus sessions, schedule changes, and calendar data rather than asking the user to duplicate tracking work.

Widgets and Live Activities should display the same current task and timing state as the app.

Notifications should be generated from the same schedule model and respect the same user preferences.

### Anti-Patterns

Do not create separate "calendar tasks" and "today tasks" from the user's perspective.

Do not let Focus history become disconnected from task completion.

Do not require users to manually categorize the same item in multiple places.

Do not let widgets show stale schedule state without visible fallback handling.

## Principle 7: Native Feeling Is More Important Than Novelty

Chrono should feel like it belongs on iOS.

This does not mean copying Apple apps. It means respecting platform behavior: safe areas, gestures, haptics, accessibility, motion preferences, system permissions, input methods, Live Activities, Dynamic Island, widgets, Shortcuts, and Apple Watch expectations.

The product may have its own visual identity, but it should not fight the operating system.

### Practical Requirements

Primary interactions should feel physically responsive. Touch targets must meet iOS minimums. Sheets should behave like native sheets. Navigation should respect safe areas. Scrolling should feel natural. Haptics should correspond to meaningful interaction moments.

Permission prompts should be preceded by clear in-app explanations. The app should explain why Calendar, Reminders, Notifications, Location, HealthKit, or Apple Music access improves the experience before triggering a system dialog.

Accessibility settings must be honored:

- Dynamic Type.
- VoiceOver.
- Reduce Motion.
- Reduce Transparency.
- High Contrast.
- Color differentiation.

Where native platform features exist, Chrono should use them to reduce friction rather than adding custom replacements.

### Anti-Patterns

Do not use web-like interaction patterns when native patterns are expected.

Do not create custom permission screens that obscure system choices.

Do not depend on transparency or blur for legibility.

Do not create gestures that conflict with system navigation.

## Principle 8: Progressive Depth

Chrono should be simple at first touch and deep when needed.

A new user should be able to add a task, schedule it, and complete it without understanding every feature. A power user should be able to configure recurrence, categories, AI behavior, widgets, focus preferences, calendar sources, and weekly reviews.

Depth should unfold through context.

### Practical Requirements

The Task Editor should open in a compact state for simple edits and expand for advanced details.

Quick Add should create a usable task with minimal information, then allow refinement.

Settings should be organized by user intent rather than technical system structure.

Advanced recurrence should be available but not forced into the common path.

AI settings should support simple defaults and advanced controls. A user should be able to say "suggest schedules but never apply automatically" without reading a technical explanation.

Insights should open with a useful summary, then allow deeper exploration.

### Anti-Patterns

Do not expose every field at once.

Do not hide essential actions behind advanced menus.

Do not create a settings structure that mirrors database or implementation concepts.

Do not make the product feel empty for beginners or shallow for experts.

## Principle 9: Visual Hierarchy Should Reflect Temporal Hierarchy

Chrono's visual hierarchy should map to time and importance.

The current task, next task, overdue work, free time, conflicts, and upcoming commitments should have distinct visual treatments. The user should not have to parse a dense list to know what matters now.

### Practical Requirements

The current task should be visually elevated through subtle scale, glow, progress, or border treatment.

The next task should be easy to identify without competing with the current task.

Overdue tasks should be visible but not alarming unless they are urgent.

Free time should be represented intentionally. Empty space should communicate availability, not absence of design.

Calendar conflicts should use amber or warning treatment with clear explanation.

Completed tasks should collapse to reduce clutter while remaining accessible.

### Anti-Patterns

Do not give every task equal visual weight.

Do not use priority color so aggressively that it overwhelms schedule structure.

Do not make completed tasks dominate the Today screen.

Do not hide free time by collapsing empty timeline space entirely.

## Principle 10: The Product Should Make Capacity Visible

A planner is only useful if it helps users see capacity.

Chrono should help the user understand whether a day is realistic. That means showing occupied time, free time, breaks, travel, focus load, unscheduled work, and overload conditions.

### Practical Requirements

The Today summary should explain the day in plain language:

```text
You have 6 tasks today. Your busiest window is 2-5 PM. There is 45 minutes free before dinner.
```

The Calendar should show overloaded days without requiring the user to inspect every item.

The Inbox should make unscheduled commitments visible.

AI should consider the user's existing schedule before suggesting additional work.

Insights should compare planned duration to actual completion where available.

### Anti-Patterns

Do not show task count as the main measure of workload. Ten 5-minute tasks are different from two 3-hour tasks.

Do not let users accidentally create impossible schedules without warning.

Do not treat breaks as empty time when they are intentionally planned.

## Principle 11: Defaults Should Be Opinionated But Adjustable

Chrono should make strong default decisions so users do not have to configure everything.

At the same time, planning is personal. Users should be able to adjust the system when defaults do not fit their life.

### Practical Requirements

Default categories should be useful:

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

Default priority levels should remain simple:

- Low.
- Medium.
- High.
- Critical.

Default focus modes should include:

- Countdown.
- Pomodoro.
- Stopwatch.
- Custom.
- Flow Mode.

Default timeline scale should work for a typical day, while pinch zoom supports denser or broader planning.

Default notification behavior should be helpful but restrained.

### Anti-Patterns

Do not require setup before the product is useful.

Do not make defaults so generic that the app feels unopinionated.

Do not bury customization so deeply that users cannot adapt the app.

## Principle 12: Every State Deserves Design

Chrono must define more than the ideal full-data state.

Production-quality software spends much of its life in transitional, empty, failed, loading, permission-limited, offline, partial, and conflicting states. These are not edge decorations. They are part of the product experience.

### Required States

Every major screen should define:

- Loading state.
- Empty state.
- Partial data state.
- Error state.
- Offline state.
- Syncing state.
- Permission denied state where relevant.
- First-use state.
- Returning user state.
- Overloaded state where relevant.
- Conflict state where relevant.

### Practical Requirements

Empty states should help users take the next action. They should not merely describe absence.

Example:

```text
Nothing planned today.
```

Supporting action:

```text
Plan My Day
```

Loading states should preserve layout to avoid jarring shifts.

Offline states should explain what still works and what will sync later.

Permission denied states should provide a path to continue with reduced functionality.

Errors should be recoverable where possible.

### Anti-Patterns

Do not show blank screens.

Do not show raw technical errors.

Do not make permission denial feel like the app is unusable unless the feature truly cannot work.

Do not rely on spinners for every loading state.

## Principle 13: Accessibility Is Part Of The Core Design

Chrono should be usable by people with different visual, motor, cognitive, and sensory needs.

Accessibility must be specified from the beginning because many Chrono interactions involve dense time information, gestures, color, motion, blur, and haptics.

### Practical Requirements

Every meaningful visual state must have a non-color cue.

Task cards should expose clear VoiceOver labels:

```text
Task. Finance reading. Today, 10:30 AM to 11:30 AM. Medium priority. Starts in 15 minutes.
```

Interactive controls must have descriptive accessibility labels.

Drag and drop interactions must have non-drag alternatives:

- Move earlier.
- Move later.
- Change time.
- Change duration.
- Schedule next free slot.

Reduce Motion should simplify or replace:

- Shared-element transitions.
- Card parallax.
- Background drift.
- Animated progress effects.
- Large spring motions.

Reduce Transparency should replace glass surfaces with solid high-legibility materials.

Dynamic Type should be supported without breaking primary workflows.

### Anti-Patterns

Do not make drag gestures the only way to reschedule.

Do not communicate conflict, priority, category, or completion by color alone.

Do not let glass effects reduce contrast.

Do not ignore VoiceOver order in timeline and calendar layouts.

## Principle 14: Privacy Must Be Felt, Not Merely Claimed

Chrono handles deeply personal data: schedules, locations, routines, focus patterns, productivity habits, calendar events, and potentially health-adjacent focus data.

The product must communicate privacy through behavior, defaults, and control.

### Practical Requirements

Permissions should be contextual. Ask for Calendar access when calendar sync becomes relevant. Ask for Notifications when reminders or Live Activities are being configured. Ask for Location only when location-based reminders or travel estimates are being used.

AI features should clearly explain what data they need. Users should be able to control AI access levels where practical.

Notification previews should respect privacy settings.

Export and deletion controls should be available in Settings.

Sensitive insights should be phrased carefully. For example, the app may say:

```text
Your focus sessions are usually longer before noon.
```

It should avoid making unsupported claims about health, mental state, or ability.

### Anti-Patterns

Do not ask for all permissions during onboarding without context.

Do not expose private calendar details in widgets or notifications unless the user enables that detail level.

Do not make AI feel like it is reading more than necessary.

Do not infer sensitive traits from productivity behavior.

## Principle 15: The Interface Should Teach Through Use

Chrono should not rely on long tutorials. It should reveal behavior through clear affordances, motion, labels, previews, and helpful first-use moments.

The user should learn that cards can move because they lift, respond, and show destinations. The user should learn that AI can help because suggestions appear at moments of planning friction. The user should learn that free time matters because it is visible.

### Practical Requirements

First-use guidance should be contextual and dismissible.

Gestures should have visible affordances:

- Drag handles where resizing is available.
- Lift animation on long press.
- Slot preview while dragging.
- Swipe action reveal.
- Pinch zoom response.

AI features should include example prompts where helpful, but examples should not crowd daily use after onboarding.

Empty states should teach the primary action.

### Anti-Patterns

Do not create a multi-page tutorial that users must memorize.

Do not hide critical gestures without alternate visible controls.

Do not leave advanced features discoverable only by accident.

## Principle 16: Design For Repetition

Chrono will be used repeatedly throughout the day. The interface must tolerate frequent opening, quick scanning, small edits, and short sessions.

A design that feels impressive once may become exhausting after fifty daily uses. Chrono should optimize for long-term comfort.

### Practical Requirements

The Today screen should load into useful content immediately.

Common actions should be close to the user's thumb on iPhone.

Repeated interactions should have short, smooth feedback.

The app should remember context, such as last calendar view, timeline scroll position where appropriate, selected filters, and preferred focus mode.

Visual flourishes should be subtle enough to age well.

### Anti-Patterns

Do not over-animate common actions.

Do not make the user pass through decorative screens to reach the plan.

Do not place frequent actions in hard-to-reach areas without alternatives.

Do not make every interaction feel ceremonious.

## Principle 17: Documentation Is A Product Surface

Because this repository is the source of truth for future implementation, documentation quality directly affects product quality.

Every document should help future designers, engineers, and AI agents make consistent decisions.

### Practical Requirements

Documents should be explicit about:

- Scope.
- User goals.
- Layout.
- Behavior.
- States.
- Accessibility.
- Motion.
- Haptics.
- Data implications.
- Open questions where unavoidable.

Documents should avoid unresolved contradictions. If a later decision changes an earlier document, update the earlier document.

Documents should not include placeholder sections. A file should exist only when it contains real specification content.

### Anti-Patterns

Do not write "TBD" sections unless they are clearly part of an intentional decision log.

Do not use generic product language that could apply to any app.

Do not create files only to satisfy a folder structure.

Do not let implementation details override product intent without documenting the tradeoff.

## Principle Hierarchy

When principles conflict, resolve them in this order:

1. User trust and safety.
2. Accessibility.
3. Schedule accuracy and data integrity.
4. Calm and clarity.
5. Speed of common workflows.
6. Native platform expectations.
7. Visual polish.
8. Advanced customization.

For example, if a glass effect looks beautiful but reduces contrast, accessibility wins.

If an AI suggestion would save time but silently changes the user's schedule, trust wins.

If a gesture is elegant but undiscoverable and has no accessible alternative, accessibility and clarity win.

If a feature is powerful but makes simple task capture slower, speed of common workflows wins unless the advanced path is explicitly optional.

## Design Review Checklist

Use this checklist when evaluating future Chrono designs.

- Does the design make time visible?
- Does the user know what is happening now and next?
- Can the user change the plan quickly?
- Is the workflow calm under pressure?
- Is AI explainable, reversible, and optional?
- Does the design respect native iOS expectations?
- Are empty, loading, offline, permission, and error states defined?
- Is there a non-gesture alternative for gesture-based actions?
- Is there a non-color cue for every important state?
- Does the screen avoid unnecessary information density?
- Does the interaction remain comfortable after repeated daily use?
- Does the design preserve a single schedule model?
- Does the product voice avoid shame and hype?
- Does the documentation provide enough specificity for implementation?

## Decision Summary

Chrono's design principles are:

- Time is the primary material.
- Calm is a functional requirement.
- The plan must be easy to change.
- Capture should be faster than memory decay.
- Intelligence must be explainable and reversible.
- One schedule should power many views.
- Native feeling is more important than novelty.
- Depth should be progressive.
- Visual hierarchy should reflect temporal hierarchy.
- Capacity should be visible.
- Defaults should be opinionated but adjustable.
- Every state deserves design.
- Accessibility is core design.
- Privacy must be felt.
- The interface should teach through use.
- The product must be designed for repetition.
- Documentation is itself a product surface.

These principles are binding for the rest of the Chrono specification.

