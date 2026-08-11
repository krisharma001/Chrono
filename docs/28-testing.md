# Testing

## Purpose

This document defines Chrono's testing strategy for future implementation. Testing must protect the areas where planner apps most often fail: time zones, recurrence, sync, conflicts, notifications, offline behavior, accessibility, and AI-applied changes.

This repository is documentation-only. No test code belongs here.

## Testing Thesis

Chrono must be trusted with time.

If a planner loses tasks, shifts time incorrectly, duplicates recurring items, misses notifications, or silently applies bad AI changes, users will stop trusting it.

Testing should focus on correctness, recoverability, accessibility, and user trust.

## Test Categories

Future implementation should include:

- Unit tests.
- Integration tests.
- End-to-end tests.
- Accessibility tests.
- Visual regression checks where practical.
- Offline/sync tests.
- Security/RLS tests.
- AI proposal tests.
- Notification tests.
- Performance tests.

## Critical Unit Test Areas

Must test:

- Date formatting.
- Time zone conversion.
- Duration calculation.
- Free time calculation.
- Current task detection.
- Next task detection.
- Conflict detection.
- Recurrence expansion.
- Recurrence edit scope.
- Task completion.
- AI proposal diffing.
- Undo behavior.

Date and recurrence tests should include daylight saving transitions.

## Integration Tests

Integration tests should cover:

- Create task and render in Today.
- Schedule Inbox task.
- Drag task to new time.
- Complete task and update Insights.
- Start focus from task.
- End focus and update task/session.
- Calendar source sync.
- Apply AI proposal.
- Offline create then sync.

## End-To-End Tests

Core E2E flows:

- First launch and onboarding.
- Quick Add task.
- Plan My Day.
- Reschedule by drag.
- Complete task.
- Start and end Focus.
- Weekly Review.
- Settings permission recovery.

E2E should validate user-visible behavior, not internal implementation details.

## Accessibility Testing

Must test:

- VoiceOver labels.
- Dynamic Type layout.
- Reduce Motion.
- Reduce Transparency.
- High Contrast.
- Minimum touch targets.
- Keyboard navigation on iPad.
- Non-color state cues.

Timeline, Calendar, Task Editor, Focus, and Settings require special attention.

## Offline And Sync Testing

Test:

- Create task offline.
- Complete task offline.
- Reschedule offline.
- Start focus offline.
- Sync after reconnect.
- Conflict after two-device edit.
- Pending sync indicator.
- Sync failure recovery.

## AI Testing

AI tests should validate contracts:

- Quick Add parse output shape.
- Ambiguity handling.
- Proposal preview.
- Apply proposal.
- Undo proposal.
- Stale proposal detection.
- Privacy settings respected.
- AI disabled state respected.

Do not rely only on model output snapshots. Validate deterministic wrappers and safety constraints.

## Notification Testing

Test:

- Upcoming task reminders.
- Focus completion.
- Break reminders.
- Notification actions.
- Quiet hours.
- Privacy modes.
- Permission denied state.

## Security Testing

Test:

- RLS prevents cross-user access.
- Provider tokens are not exposed.
- Account deletion path.
- Data export authorization.
- AI workflow scoping.

## Performance Testing

Test:

- Today load with large schedule.
- Calendar month/year loading.
- Drag responsiveness.
- Timer stability.
- Insights aggregation.
- Battery impact of Focus scenes.

## Regression Testing

Any bug involving time, sync, recurrence, AI apply, or notifications must receive a regression test.

## Decision Summary

Chrono testing should prioritize trust-critical behavior:

- Time correctness.
- Recurrence.
- Sync.
- Offline.
- Notifications.
- AI proposals.
- Accessibility.
- Security.
- Performance.

