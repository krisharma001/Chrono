# State Management

## Purpose

This document defines Chrono's state management architecture at the specification level. It explains which state belongs locally, which state is server-synced, how offline changes should behave, how optimistic updates work, and how UI state should remain separate from durable product data.

This is documentation only. It does not create stores, hooks, reducers, or implementation code.

## State Thesis

Chrono should feel instant while preserving schedule integrity.

The user should be able to create, complete, reschedule, and focus on tasks without waiting for the network. At the same time, the system must avoid silent data loss, cross-device confusion, and AI changes that cannot be reviewed.

State management must support:

- Offline-first actions.
- Optimistic updates.
- Multi-device sync.
- Calendar provider constraints.
- AI proposal previews.
- Local UI responsiveness.
- Clear conflict recovery.

## State Categories

Chrono state has five categories:

```text
Server state
Local durable state
Local UI state
Derived state
Transient interaction state
```

Each category has different ownership and persistence rules.

## Server State

Server state is synced user data.

Examples:

- Timeline items.
- Tasks.
- Events.
- Routines.
- Categories.
- Calendar sources.
- Focus sessions.
- AI proposals.
- Preferences.
- Notifications metadata.

Server state should be cached locally for speed and offline use.

## Local Durable State

Local durable state persists on device but may not need server sync.

Examples:

- Last selected Calendar view.
- Last Insights period.
- Dismissed local tips.
- Local draft content before save.
- Device-specific widget settings.
- Local notification scheduling metadata.

Local durable state should survive app restart.

## Local UI State

Local UI state controls current interface behavior.

Examples:

- Open sheet.
- Selected tab.
- Search query.
- Expanded section.
- Active filter UI.
- Scroll position.
- Selected calendar date.

Local UI state should not be treated as product data.

## Derived State

Derived state is computed from source data.

Examples:

- Current task.
- Next task.
- Free time blocks.
- Overloaded day.
- Completion percentage.
- Busiest window.
- Focus eligibility.
- Calendar conflict list.

Derived state should not be duplicated in the database unless needed for performance with clear invalidation rules.

## Transient Interaction State

Transient state exists only during interactions.

Examples:

- Drag position.
- Resize preview.
- Pressed state.
- Sheet gesture progress.
- AI proposal hover/selection.
- Conflict preview.

Transient state should be fast and isolated from durable data until committed.

## Recommended Future Stack

The recommended eventual app stack includes:

- Zustand for local client state.
- TanStack Query for server state and caching.
- Supabase for backend and realtime.
- Local persistence layer for offline-first data.

This document does not require a specific implementation, but future code should preserve these responsibilities.

## Optimistic Updates

Optimistic updates should be used for low-risk actions:

- Create task.
- Complete task.
- Reschedule Chrono-owned task.
- Resize Chrono-owned task.
- Update category.
- Add subtask.
- Start focus session.

Optimistic updates should be avoided or previewed for:

- External calendar edits.
- Account deletion.
- Data deletion.
- AI proposal apply without user confirmation.
- Provider reconnect.

## Pending Sync

Offline or delayed mutations should create pending sync state.

Item-level pending state:

- Subtle icon.
- Accessible label.
- Not visually noisy.

Example:

```text
Pending sync.
```

If sync succeeds, pending state disappears.

If sync fails, show recoverable state.

## Conflict Handling

Conflicts may occur when:

- Same task changed on two devices.
- External calendar changes.
- AI proposal applies to stale data.
- Offline edit conflicts with server update.

Conflict resolution should show:

- What changed locally.
- What changed remotely.
- Recommended resolution.
- User choice where needed.

Simple non-overlapping changes may merge automatically.

## AI Proposal State

AI proposals must remain separate from applied schedule state until user confirms.

States:

- Draft.
- Loading.
- Previewed.
- Edited.
- Applied.
- Dismissed.
- Failed.
- Undone.

Applying a proposal should produce a batch mutation with undo metadata where feasible.

## Focus State

Focus session state must be reliable.

State includes:

- Active session.
- Timer mode.
- Start time.
- Paused state.
- Pause duration.
- Associated task.
- Live Activity state.

Focus should continue through backgrounding where platform allows.

Server sync should not be required for local timer continuity.

## Calendar State

Calendar state includes:

- Selected date.
- Selected view.
- Visible sources.
- Filters.
- Sync status.
- Loaded date ranges.

Calendar source visibility is durable user preference.

Current selected view/date is local durable or UI state depending on context.

## Today State

Today state includes:

- Current date.
- Timeline range.
- Current task.
- Free time blocks.
- Overdue items.
- AI summary.
- Drag/resize interaction state.

The current task and free time are derived from timeline data and current time.

## Settings State

Settings changes should save immediately where safe.

Sensitive settings require confirmation:

- Disable AI.
- Disconnect calendar.
- Delete account.
- Delete data.

Settings should handle offline limitations gracefully.

## Cache Invalidation

Changes to timeline items should invalidate or recompute:

- Today.
- Calendar ranges.
- Free time.
- Conflicts.
- Insights summaries.
- Notifications.
- Widgets.
- Live Activities.

AI suggestions based on stale data should be refreshed or marked stale before applying.

## Realtime

Realtime updates should be used for:

- Multi-device task edits.
- Focus session changes.
- Calendar sync status.
- AI proposal completion.

Realtime should update cached state carefully and avoid disrupting active local edits.

## State Review Checklist

Use this checklist when designing state:

- Is this server, local durable, UI, derived, or transient state?
- Can it be computed instead of stored?
- Does it need offline support?
- Does it support optimistic update?
- What happens on sync failure?
- What happens on another device edit?
- Does AI apply to current data?
- Is user privacy preserved?

## Decision Summary

Chrono state management should:

- Separate server, local durable, UI, derived, and transient state.
- Support optimistic offline-first behavior.
- Keep AI proposals separate until applied.
- Preserve focus timing locally.
- Handle sync conflicts clearly.
- Avoid duplicated derived state unless justified.
- Keep the app fast without compromising data integrity.

