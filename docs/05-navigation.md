# Navigation

## Purpose

This document defines Chrono's navigation model. It explains how users move through the product, how primary and secondary surfaces are reached, how modal flows behave, how gestures support movement, and how external surfaces such as widgets, Live Activities, Dynamic Island, Siri Shortcuts, and Apple Watch route into the app.

Navigation must express the information architecture defined in `04-information-architecture.md` without making the product feel complex.

Chrono's navigation should feel native, fast, predictable, and calm.

## Navigation Thesis

Chrono has five persistent destinations:

```text
Today
Calendar
Focus
Insights
Settings
```

Everything else should be contextual.

The user should not have to understand the full product structure to use Chrono. They should know:

- Today tells me what to do now.
- Calendar lets me inspect and reshape time.
- Focus helps me work on one thing.
- Insights helps me understand patterns.
- Settings lets me control the app.
- The floating action button lets me create.
- Search lets me find anything.

Navigation should support quick returns. Users will often open Chrono for a few seconds, make one adjustment, and leave. The app should not trap them in deep flows.

## Primary Navigation

The primary navigation is a floating bottom tab bar with five destinations:

```text
Today
Calendar
Focus
Insights
Settings
```

The center area should also support a floating creation action. The exact visual composition may be either:

- Five tabs plus a prominent floating action button above the bar.
- Four visible side tabs plus a centered floating action button, with all five destinations still accessible through a balanced layout.

The final component structure will be specified in `21-component-library.md`, but the navigation behavior is defined here.

## Tab Responsibilities

### Today

Today is the default launch destination for returning users.

It is used for:

- Current day planning.
- Current task.
- Upcoming task.
- Free time.
- Overdue work.
- Quick rescheduling.
- AI daily summary.
- Quick Add.

Today should preserve enough state that returning from an editor, focus session, or notification feels continuous.

### Calendar

Calendar is for broader time navigation.

It is used for:

- Agenda, day, three-day, week, month, and year views.
- Moving across dates.
- Managing calendar sources.
- Inspecting future and past schedules.
- Finding overload patterns.
- Dragging tasks across days.

Calendar should remember the user's last selected view unless the app opens it for a specific deep link.

### Focus

Focus is for execution.

It is used for:

- Starting or continuing focus sessions.
- Viewing the current focus task.
- Timer modes.
- Ambient scenes.
- Session controls.
- Focus history entry points.

If no focus session is active, the Focus tab should show a task selection and focus start state. If a session is active, the Focus tab should resume it immediately.

### Insights

Insights is for reflection.

It is used for:

- Daily review.
- Weekly review.
- Time allocation.
- Focus analytics.
- Completion trends.
- Planning accuracy.
- AI observations.

Insights should not be the place for live schedule manipulation, though it may link to schedule improvements.

### Settings

Settings is for durable preferences and account control.

It is used for:

- Account.
- Appearance.
- Calendar integrations.
- Notifications.
- AI settings.
- Focus preferences.
- Widgets and Live Activities.
- Privacy.
- Data export.
- Subscription.
- Advanced controls.

Settings should preserve scroll position when users briefly leave and return.

## Default Launch Behavior

Returning users should launch into Today by default.

Exceptions:

- If a focus session is active, launch may open Focus or show a prominent resume state on Today depending on the entry context.
- If opened from a notification, route to the relevant item or action.
- If opened from a widget, route to the widget's target.
- If opened from a Live Activity, route to the active session or task.
- If authentication is required, route to Authentication.
- If onboarding is incomplete, route to Onboarding.

The app should not always reset to the top of Today. It should preserve context where useful, while still making the current time easy to access.

## Navigation Bar Behavior

The bottom navigation should be:

- Floating.
- Translucent or solid depending on accessibility settings.
- Safe-area aware.
- Reachable.
- Stable across primary tabs.
- Visually subordinate to the current screen.

The selected tab should be obvious through icon, label, and material treatment.

Labels should remain visible unless a future design explicitly validates icon-only behavior with accessibility support.

The navigation bar should avoid hiding important timeline content. The Today timeline should account for bottom inset so the last visible item is not obscured.

## Floating Action Button

The floating action button is the primary creation entry point.

It should be available from:

- Today.
- Calendar.
- Focus when no blocking focus state is active.
- Insights if creation is relevant from an insight.
- Settings only where appropriate; it may be hidden or changed in Settings if creation is not contextually useful.

Primary creation options:

- Task.
- Event.
- Routine.
- Reminder.
- Focus Session.
- Note.

The action menu may adapt by context.

Today:

- Task.
- Event.
- Routine.
- Reminder.
- Focus.

Calendar:

- Task.
- Event.
- Time Block.
- Routine.

Focus:

- Start Focus.
- Choose Task.
- Custom Timer.

Insights:

- Apply Suggestion where relevant.
- Create Routine from Insight.

Settings:

- Usually no global create action unless the design preserves the FAB globally for consistency.

## Quick Add Navigation

Quick Add is not a separate destination. It is a creation surface that appears from context.

Quick Add may appear as:

- A bottom input bar.
- A compact sheet.
- An expanded natural language entry surface.
- A system shortcut entry point.

Quick Add should return the user to the originating context after completion.

Examples:

- Open Quick Add from Today, create "Gym tomorrow at 7", return to Today with a confirmation toast.
- Open Quick Add from Calendar day view, create a task in a selected time range, remain in Calendar with the new item visible.
- Open Quick Add from a widget, create an item, then route to Today or dismiss depending on system constraints.

## Editor Navigation

Editors should generally open as sheets rather than full tabs.

Editor types:

- Task Editor.
- Event Editor.
- Routine Editor.
- Reminder Editor.
- Focus Session Editor.
- Category Editor.
- Calendar Source Editor.

### Sheet Behavior

Editors should support:

- Compact height for simple edits.
- Expanded height for advanced fields.
- Drag to expand.
- Drag to dismiss where safe.
- Unsaved change protection.
- Keyboard avoidance.
- Accessible close and save actions.

Autosave may reduce the need for manual Save, but the user should understand whether changes are saved.

### Editor Return Behavior

Closing an editor should return to the originating surface:

- Today task opens from Today, closes back to Today.
- Calendar event opens from Calendar, closes back to Calendar.
- Search result opens editor, closes back to Search or the item's source depending on the selected action.
- Notification opens a task editor, closes to Today unless a more specific source is known.

## Modal And Sheet Hierarchy

Chrono should avoid stacking many modals.

Preferred hierarchy:

```text
Primary Screen
  Sheet
    Inline Expanded Section
    Confirmation Dialog if necessary
```

Avoid:

```text
Primary Screen
  Modal
    Modal
      Modal
        Alert
```

If a flow requires multiple steps, use an in-sheet flow with visible progress and a clear back action.

## Authentication Navigation

Authentication exists outside the main tab structure.

Authentication surfaces:

- Welcome.
- Sign in.
- Sign up.
- Continue with Apple.
- Continue with Google.
- Email flow.
- Password recovery.
- Account verification where needed.

After successful authentication:

- If onboarding is incomplete, route to Onboarding.
- If onboarding is complete, route to Today.
- If the user opened a deep link, route to the intended destination after required auth and onboarding.

Authentication should not reveal private schedule data before the user is authorized.

## Onboarding Navigation

Onboarding exists outside the main tab structure but should feel close to the product.

Onboarding should collect useful planning setup:

- Wake and sleep times.
- Planning style.
- Work or school schedule.
- Calendar permission.
- Reminder permission.
- Notification preferences.
- Focus goals.
- Categories.
- AI comfort level.

Onboarding should allow forward progress even if the user skips optional permissions.

After onboarding, route to a useful initial Today state, not a generic empty app.

## Search Navigation

Global Search should be reachable from major planning surfaces.

Entry points:

- Today header.
- Calendar header.
- Keyboard shortcut on iPad.
- Pull-down gesture where appropriate.
- Settings search for settings-specific results.

Search result selection should route by result type.

Task:

- Open task in context if date is known.
- Optionally animate to the task in Today or Calendar.

Event:

- Open event detail or calendar position.

Routine:

- Open routine editor or routine detail.

Setting:

- Open exact settings row or screen.

Location:

- Open relevant task/event results.

Search should preserve query state when returning from a quick peek, but may clear when the user fully exits.

## Calendar Navigation

Calendar navigation is scale-based.

Supported views:

- Agenda.
- Day.
- Three-day.
- Week.
- Month.
- Year.

Users can navigate Calendar by:

- Segmented view control.
- Horizontal swipes.
- Date strip.
- Month picker.
- Pinch in to zoom out.
- Pinch out to zoom in.
- Search result jump.
- Today button.

### Calendar Transition Rule

View changes should preserve temporal context.

If the user is viewing Tuesday in Day view and switches to Week, the week containing Tuesday should appear with Tuesday visually identifiable.

If the user taps a day in Month view, the app should transition to Day or Agenda for that date.

If the user pinches from Week to Month, the selected week should remain spatially connected where possible.

## Focus Navigation

Focus can be entered from many surfaces.

Entry points:

- Focus tab.
- Current task card.
- Task editor.
- Calendar item.
- Floating action button.
- Widget.
- Live Activity.
- Dynamic Island.
- Siri Shortcut.
- Apple Watch.

### Starting Focus

If a task is selected:

- Focus starts with task context.
- Planned duration is used where available.
- Next scheduled commitment is considered.

If no task is selected:

- User may choose a task.
- User may start a custom timer.
- User may start Flow Mode.

### Exiting Focus

Exit options:

- Pause.
- End session.
- Complete task.
- Save session.
- Reschedule remaining time.
- Discard session where appropriate.

If the user exits before planned completion, Chrono should ask whether to preserve progress, reschedule remaining work, or simply end.

Focus should support emergency exit through a simple gesture and visible control.

## Insights Navigation

Insights should support exploration without losing orientation.

Primary structure:

- Overview.
- Daily.
- Weekly.
- Categories.
- Focus.
- Planning accuracy.
- Routines.

Insights may use tabs or segmented controls internally, but the top-level app tab remains Insights.

Charts and insight cards may link to:

- Filtered task lists.
- Calendar date ranges.
- Routine settings.
- AI planning suggestions.
- Focus history.

Links from Insights should be explicit. The user should understand when they are leaving analysis and entering planning.

## Settings Navigation

Settings should use predictable grouped navigation.

Settings may use:

- Search.
- Grouped list.
- Detail screens.
- Toggles.
- Pickers.
- Permission status rows.
- Integration connection flows.

Settings detail screens should have clear back navigation.

Dangerous actions should not be reachable accidentally.

Account deletion, data deletion, and integration removal require confirmation.

## Gesture Navigation

Gestures should support speed but not replace visible controls.

Primary gestures:

- Swipe horizontally in Calendar to change day/week/month depending on view.
- Pinch in Calendar to change scale.
- Swipe task card for actions.
- Long press task card to drag.
- Drag sheet handle to expand or dismiss.
- Pull down in Today or Calendar for search where appropriate.
- Pull to refresh AI suggestions where appropriate.

Gesture rules:

- Gestures must not conflict with system navigation.
- Gesture actions need accessible alternatives.
- Destructive gestures require undo or confirmation.
- Gesture affordances should be discoverable through motion and visual cues.

## Deep Link Navigation

Chrono should support internal deep links for future implementation.

Conceptual deep link targets:

```text
chrono://today
chrono://today/date/{date}
chrono://calendar/date/{date}
chrono://calendar/week/{date}
chrono://task/{taskId}
chrono://event/{eventId}
chrono://focus/session/{sessionId}
chrono://focus/start/{taskId}
chrono://insights/week/{date}
chrono://settings/{section}
```

Exact URL schemes and universal links will be defined later if needed.

Deep links should respect authentication, onboarding, permissions, and deleted item states.

## External Surface Routing

### Widgets

Widget taps should route to the most specific useful destination.

Current task widget:

- Tap task: open task or Today at current task.
- Tap start focus: open Focus starting that task.
- Tap complete: perform action if supported, then update widget.

Timeline widget:

- Tap item: open item in Today or Calendar.
- Tap empty time: open Quick Add with time context where supported.

### Live Activities

Live Activity taps should open:

- Active Focus session if focus is running.
- Current task if task countdown is active.
- Today if the activity represents general schedule state.

Expanded Live Activity controls may support pause, resume, end, or complete where platform capabilities allow.

### Dynamic Island

Dynamic Island compact state should route to active Focus or current task.

Expanded state may expose limited controls. Full editing should happen in app.

### Siri Shortcuts

Shortcuts may route to:

- Add task.
- Start focus.
- End focus.
- Plan my day.
- Show next task.

Shortcut results should avoid unnecessary app opening when the action can complete in the background, but schedule previews may require opening the app.

### Apple Watch

Apple Watch actions should sync back to the phone:

- Start focus.
- Pause focus.
- Complete task.
- Delay task.

Opening the iPhone app from Watch should route to the relevant task or focus session.

## Back Navigation

Back behavior should be predictable.

Rules:

- From a detail screen, back returns to the previous screen.
- From a modal sheet, close returns to the presenting context.
- From a deep link opened cold, back may return to the most logical parent screen.
- From a notification-opened item, closing should generally land on Today.
- From onboarding, back should move to the previous onboarding step unless the step is system permission state where platform constraints apply.

Avoid trapping users in modal flows.

## State Preservation

Chrono should preserve useful navigation state.

Preserve:

- Selected Calendar view.
- Calendar date.
- Today scroll position when returning quickly.
- Active search query during search flow.
- Open editor draft.
- Focus session state.
- Settings scroll position.
- Insights selected period.

Reset:

- Temporary AI proposal after dismissal.
- Completed confirmation toast after timeout.
- Search when fully dismissed.
- One-off permission explainers after decision unless needed again.

## Empty And Error Routing

Navigation should handle missing or invalid targets.

If a task link opens a deleted task:

```text
This task no longer exists.
```

Actions:

- Return to Today.
- View recently deleted if available.

If a calendar source is disconnected:

```text
This calendar is no longer connected.
```

Actions:

- Reconnect.
- Hide source.

If a focus session link opens an ended session:

```text
This focus session has ended.
```

Actions:

- View summary.
- Start new session.

## Accessibility Navigation

Navigation must support:

- VoiceOver.
- Dynamic Type.
- Switch Control.
- Keyboard navigation on iPad.
- Reduced Motion.
- Reduced Transparency.

Bottom navigation items need clear labels.

Sheets need accessible dismiss controls.

Gesture-only navigation must have visible alternatives.

Focus order should match visual hierarchy.

Deep modal flows should announce context changes.

Calendar view changes should announce the new period.

Focus start and end should announce session state.

## Navigation Performance

Navigation should feel instant.

Targets:

- Primary tab switch under 300 ms.
- Editor sheet presentation under 300 ms.
- Calendar view transition smooth at 60 fps minimum.
- Today to Focus transition smooth and interruptible.
- Search opening with keyboard should feel immediate.

Navigation should not wait for AI results. AI content can load inside the destination.

Navigation should not block on full calendar sync if cached local data exists.

## Navigation Decision Checklist

Use this checklist when adding a new flow:

- Is this a primary destination or a contextual surface?
- Does it belong under Today, Calendar, Focus, Insights, or Settings?
- Can the user return easily?
- Does the flow preserve the originating context?
- Is a sheet sufficient, or is a full screen required?
- Does the flow work with VoiceOver and keyboard navigation?
- Does it avoid stacking multiple modals?
- Does it respect safe areas and system gestures?
- Does it support deep links or external entry points if needed?
- What happens if the target item is deleted, offline, or permission-limited?

## Decision Summary

Chrono navigation is based on:

- Five persistent primary tabs.
- A contextual floating action button.
- Sheets for editors and creation flows.
- Calendar navigation as time-scale zoom.
- Focus entry from many surfaces with one active execution model.
- Search as a global utility.
- External routing from widgets, Live Activities, Dynamic Island, Siri, notifications, and Apple Watch.
- Predictable back behavior.
- State preservation for common workflows.
- Accessible alternatives for gesture navigation.
- No unnecessary modal stacking.

Navigation should make Chrono feel simple even as the underlying product becomes powerful.

