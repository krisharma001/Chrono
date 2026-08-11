# API

## Purpose

This document defines Chrono's API specification at the product architecture level. It describes the API domains, contracts, mutation behavior, offline expectations, AI workflows, sync rules, error handling, and security requirements future implementation should follow.

This is documentation only. It does not define executable routes or code.

## API Thesis

Chrono's API should protect the shared schedule model while supporting fast optimistic clients.

The mobile app should feel instant. Mutations such as creating, completing, and rescheduling tasks should update locally first where safe, then sync to the server. The API should be idempotent, user-scoped, and consistent with the database model in `19-database.md`.

## API Domains

Primary API domains:

```text
Authentication / Profile
Preferences
Timeline
Tasks
Events
Routines
Calendar Sources
Reminders
Focus Sessions
AI Proposals
Insights
Notifications
Sync
Data Export / Deletion
```

Some domains may be implemented with direct Supabase client access, server functions, or edge functions. Sensitive workflows should use server-side APIs.

## Authentication

Authentication should use trusted provider flows:

- Apple.
- Google.
- Email.

API responsibilities after auth:

- Create profile if missing.
- Load user preferences.
- Load default categories.
- Determine onboarding state.
- Return session-safe user context.

## Profile API

Operations:

- Get profile.
- Update profile.
- Update timezone.
- Delete account request.

Profile updates should be user-scoped and validate required fields such as timezone.

## Preferences API

Operations:

- Get preferences.
- Update preferences.
- Reset onboarding.
- Update AI settings.
- Update notification settings.
- Update focus defaults.

Preference updates should be partial and idempotent.

## Timeline API

Timeline API powers Today, Calendar, widgets, and Live Activities.

Operations:

- Get timeline range.
- Get Today.
- Get item by ID.
- Create timeline item.
- Update timeline item.
- Move item.
- Resize item.
- Complete item.
- Delete item.
- Restore item where undo is supported.

Range query parameters:

```text
start_at
end_at
types
calendar_sources
categories
include_completed
include_deleted
```

Responses should include enough data to render cards without additional round trips.

## Task API

Operations:

- Create task.
- Update task.
- Complete task.
- Reopen task.
- Move to Inbox.
- Schedule task.
- Delete task.
- Add subtask.
- Update subtask.
- Complete subtask.
- Reorder subtasks.

Task creation must support:

- Simple title only.
- Scheduled task.
- Inbox task.
- AI-parsed task.
- Recurring task.

## Event API

Operations:

- Create Chrono event.
- Update Chrono event.
- Delete Chrono event.
- Read imported event.
- Request provider edit where allowed.

Read-only imported events should reject unavailable mutations with clear errors.

## Routine API

Operations:

- Create routine.
- Update routine.
- Disable routine.
- Delete routine.
- Generate occurrences.
- Complete routine occurrence.
- Update routine steps.

Recurring occurrence generation should be deterministic and avoid duplicates.

## Calendar Source API

Operations:

- Connect provider.
- List sources.
- Update source visibility.
- Refresh sync.
- Disconnect source.
- Reconnect source.

Provider tokens should be handled server-side.

Calendar sync should report:

- Syncing.
- Synced.
- Failed.
- Permission expired.
- Read-only.

## Reminder API

Operations:

- Create reminder.
- Update reminder.
- Delete reminder.
- Mark delivered.
- Record action.

Reminder scheduling may involve local device scheduling, server scheduling, or both depending on platform needs.

## Focus Session API

Operations:

- Start focus session.
- Pause.
- Resume.
- End.
- Complete task from focus.
- Save journal entry.
- Get focus history.

Focus session timing must handle:

- Background app state.
- Device clock drift where possible.
- Offline session start and later sync.

## AI Proposal API

AI workflows should create proposal objects before applying meaningful changes.

Operations:

- Parse quick add.
- Estimate duration.
- Suggest schedule.
- Plan day.
- Replan remaining day.
- Resolve conflict.
- Generate subtasks.
- Generate insights.
- Create AI proposal.
- Apply proposal.
- Dismiss proposal.
- Undo applied proposal where feasible.

AI proposal response should include:

```text
proposal_id
summary
items
confidence
reasoning_summary
expires_at
```

Proposal items should include before and after data for user review.

## Insights API

Operations:

- Get daily review.
- Get weekly review.
- Get time allocation.
- Get focus analytics.
- Get planning accuracy.
- Get category trends.
- Get AI observations if enabled.

Insights should load deterministic summaries independently from AI observations.

## Notification API

Operations:

- Register device.
- Update notification preferences.
- Schedule notification metadata.
- Record notification delivery.
- Record notification action.

Notification content must respect privacy settings.

## Sync API

Sync must support offline-first clients.

Required features:

- Pull changes since cursor.
- Push local changes.
- Idempotency keys.
- Conflict detection.
- Soft deletion sync.
- Device identifiers.

Conflict response should identify:

- Entity.
- Local version.
- Remote version.
- Conflict fields.
- Resolution options where possible.

## Data Export And Deletion API

Operations:

- Request export.
- Get export status.
- Download export.
- Request account deletion.
- Cancel deletion if policy allows.

Deletion must be explicit, authenticated, and policy-compliant.

## Idempotency

Mutating APIs should support idempotency keys.

Use cases:

- Task creation retry.
- AI proposal apply.
- Notification action.
- Offline sync replay.
- Calendar provider retry.

Duplicate requests with same idempotency key should not create duplicate tasks or events.

## Error Model

API errors should be structured.

Fields:

```text
code
message
details
retryable
user_action
```

Examples:

- permission_denied.
- not_found.
- validation_failed.
- conflict_detected.
- provider_read_only.
- ai_unavailable.
- sync_required.
- rate_limited.

Client should never show raw server errors to users.

## Authorization

Every API must enforce user ownership.

Rules:

- User can access only their own data.
- Provider callbacks must verify ownership and state.
- AI workflows must scope data to requesting user.
- Service-role operations must be tightly limited.

## Performance

API should support:

- Fast Today load.
- Date range calendar queries.
- Incremental sync.
- Cached insights.
- Paginated history.
- Lazy loading old data.

Today should not require dozens of sequential requests.

## Decision Summary

Chrono's API should:

- Preserve one shared schedule model.
- Support optimistic clients and offline sync.
- Use idempotent mutations.
- Keep AI changes proposal-based.
- Enforce user ownership and privacy.
- Provide structured errors.
- Separate deterministic data from slower AI workflows.
- Support calendar sources, notifications, focus, insights, export, and deletion.

