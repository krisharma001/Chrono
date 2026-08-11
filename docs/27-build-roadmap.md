# Build Roadmap

## Purpose

This document defines the recommended implementation roadmap for Chrono after the specification reaches a stable v1. It breaks the project into milestones so future coding agents build the app in controlled phases rather than attempting the entire product at once.

This repository remains documentation-only. The roadmap is for future implementation repositories.

## Roadmap Thesis

Chrono should be built from foundation to product loop.

Do not begin with advanced AI, widgets, or Apple Watch. Begin with the schedule model, design system, Today timeline, task creation, and local-first behavior.

## Phase 0: Specification Freeze

Milestone 0.1:

- Finish docs `00` through `31`.
- Review consistency.
- Resolve contradictions.
- Mark v1 scope.

Milestone 0.2:

- Create implementation repository.
- Link to specs.
- Add rule that implementation must follow docs.

## Phase 1: Project Foundation

Milestone 1:

- Initialize React Native / Expo app.
- Configure TypeScript.
- Configure routing.
- Configure linting and formatting.
- Add testing setup.

Milestone 2:

- Implement design tokens.
- Implement theme provider.
- Implement typography.
- Implement materials.
- Implement primitive components.

Milestone 3:

- Implement AppShell.
- Implement bottom navigation.
- Implement floating action button.
- Implement modal/sheet host.
- Implement toast host.

## Phase 2: Local Schedule Core

Milestone 4:

- Define local timeline item models.
- Implement local task creation.
- Implement local task editing.
- Implement categories.
- Implement basic persistence.

Milestone 5:

- Implement Today timeline shell.
- Add hour labels.
- Add current time indicator.
- Add task cards.
- Add empty state.

Milestone 6:

- Implement Quick Add without AI.
- Add Inbox behavior.
- Add scheduling from task editor.
- Add completion and undo.

## Phase 3: Direct Manipulation

Milestone 7:

- Implement task drag rescheduling.
- Implement duration resize.
- Add conflict previews.
- Add accessible alternatives.

Milestone 8:

- Implement Calendar Day View.
- Share task cards with Today.
- Add date navigation.

Milestone 9:

- Implement Agenda and Week views.
- Add Month view summary.
- Add filters.

## Phase 4: Backend And Sync

Milestone 10:

- Set up Supabase.
- Implement database schema.
- Implement RLS.
- Implement auth.

Milestone 11:

- Implement sync for tasks and categories.
- Add optimistic updates.
- Add pending sync indicators.
- Add conflict handling.

Milestone 12:

- Implement calendar source sync.
- Add provider constraints.
- Add read-only event handling.

## Phase 5: AI Planning

Milestone 13:

- Implement Quick Add parsing.
- Add AI duration estimates.
- Add AI task suggestions.

Milestone 14:

- Implement Plan My Day proposal.
- Add proposal preview.
- Add apply and undo.

Milestone 15:

- Implement conflict resolution AI.
- Implement replan remaining day.

## Phase 6: Focus

Milestone 16:

- Implement Focus tab.
- Implement countdown timer.
- Implement task-linked focus.

Milestone 17:

- Add Pomodoro, Stopwatch, and Flow Mode.
- Add focus session history.
- Add focus completion flow.

Milestone 18:

- Add ambient controls and focus scenes.
- Add Live Activity support where feasible.

## Phase 7: Insights

Milestone 19:

- Implement daily review.
- Implement weekly review.
- Implement category summaries.

Milestone 20:

- Add focus analytics.
- Add planning accuracy.
- Add slipped task detection.

Milestone 21:

- Add AI observations and recommendations.

## Phase 8: Settings And Platform

Milestone 22:

- Implement Settings.
- Add account, appearance, notifications, AI, focus, privacy, data sections.

Milestone 23:

- Implement notifications.
- Add notification actions.
- Add quiet hours.

Milestone 24:

- Implement widgets.
- Implement Live Activities.
- Implement Dynamic Island behavior.

Milestone 25:

- Implement Apple Watch companion.

## Phase 9: Polish And Release

Milestone 26:

- Accessibility audit.
- Dynamic Type audit.
- Reduce Motion audit.
- Reduce Transparency audit.

Milestone 27:

- Performance optimization.
- Timeline virtualization.
- Calendar lazy loading.
- Battery testing.

Milestone 28:

- Error state audit.
- Offline state audit.
- Sync conflict testing.

Milestone 29:

- Subscription and premium flow if included.
- Data export.
- Account deletion.

Milestone 30:

- App Store preparation.
- Privacy labels.
- TestFlight.
- Release candidate.

## Roadmap Rules

- Each milestone must have acceptance criteria.
- Do not start advanced platform features before the core loop works.
- Do not add AI apply behavior before preview and undo exist.
- Do not build widgets before schedule state is reliable.
- Do not ship without accessibility audits.

## V1 Definition

V1 should include:

- Auth.
- Onboarding.
- Today.
- Task system.
- Basic Calendar.
- Focus timer.
- Basic Insights.
- Settings.
- Sync.
- Notifications.
- AI Quick Add and Plan My Day.

V1 may defer:

- Full Apple Watch.
- Full Year View.
- Advanced focus scoring.
- Complex widgets.
- Vision Pro.
- Team collaboration.

## Decision Summary

Chrono should be built in phases:

- Specification.
- Foundation.
- Local schedule core.
- Direct manipulation.
- Backend and sync.
- AI.
- Focus.
- Insights.
- Settings and platform.
- Polish and release.

This roadmap exists to keep implementation disciplined and prevent premature complexity.

