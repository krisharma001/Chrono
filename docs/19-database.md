# Database

## Purpose

This document defines Chrono's database specification at the product architecture level. It describes the core data model, ownership rules, relationship structure, security expectations, sync behavior, soft deletion, realtime needs, and data integrity requirements.

This is documentation only. It is not an executable migration file.

The eventual implementation is expected to use Supabase Postgres unless a future architecture decision replaces it. The data model should be designed so a senior engineer can translate this document into migrations, Row Level Security policies, indexes, realtime subscriptions, and API contracts.

## Database Thesis

Chrono's database should preserve one shared schedule model.

Tasks, calendar events, routines, reminders, focus sessions, breaks, AI proposals, widgets, Live Activities, and insights should not become disconnected data silos. The database may use separate tables for correctness and performance, but the product model must remain unified around time.

The system must support:

- Offline-first local behavior.
- Cloud sync.
- Multi-device consistency.
- User-owned private data.
- External calendar sources.
- AI-generated proposals.
- Recurring items.
- Focus history.
- Analytics and insights.
- Soft deletion and undo.

## Security Principles

Chrono stores sensitive personal planning data. Security is foundational.

Requirements:

- Every user-owned row must be scoped to a user.
- Row Level Security must prevent cross-user access.
- Service-role access must be limited to trusted server workflows.
- External integrations must store only necessary tokens and metadata.
- Sensitive provider tokens must never be exposed to clients.
- Deleted account data must follow documented deletion policy.
- AI workflows must receive only the data required for the requested task.

## Core Entities

Core tables:

```text
profiles
user_preferences
categories
timeline_items
tasks
events
routines
routine_steps
reminders
subtasks
attachments
locations
calendar_sources
external_calendar_events
focus_sessions
focus_journal_entries
ai_proposals
ai_proposal_items
notifications
sync_events
```

Some tables may be merged or split later for performance, but the concepts must remain represented.

## Profiles

`profiles` stores user-level identity metadata beyond authentication.

Fields:

```text
id UUID primary key
auth_user_id UUID unique not null
display_name TEXT
avatar_url TEXT
timezone TEXT not null
locale TEXT
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- `auth_user_id` links to the authentication provider user.
- Profile deletion should be soft first where policy requires recovery or deletion processing.
- Time zone is required for correct schedule interpretation.

## User Preferences

`user_preferences` stores durable planning and app behavior settings.

Fields:

```text
id UUID primary key
user_id UUID not null
planning_style TEXT
wake_time TIME
sleep_time TIME
weekend_wake_time TIME
weekend_sleep_time TIME
theme TEXT
timeline_density TEXT
ai_enabled BOOLEAN not null
ai_apply_mode TEXT not null
notifications_enabled BOOLEAN
quiet_hours JSONB
focus_defaults JSONB
privacy_settings JSONB
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
```

Rules:

- One active preference row per user unless versioning is introduced.
- JSONB may be used for flexible preferences, but frequently queried preferences should become explicit columns.

## Categories

`categories` stores user-defined and default planning categories.

Fields:

```text
id UUID primary key
user_id UUID not null
name TEXT not null
icon TEXT
color TEXT
emoji TEXT
default_duration_minutes INTEGER
ai_scheduling_preference JSONB
sort_order INTEGER
is_default BOOLEAN not null
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Default categories are copied or materialized per user so customization is safe.
- Deleted categories should not destroy historical task records.

## Timeline Items

`timeline_items` is the unified schedule layer.

Fields:

```text
id UUID primary key
user_id UUID not null
type TEXT not null
title TEXT not null
description TEXT
status TEXT not null
start_at TIMESTAMPTZ
end_at TIMESTAMPTZ
duration_minutes INTEGER
deadline_at TIMESTAMPTZ
timezone TEXT
category_id UUID
priority TEXT
source TEXT not null
source_id UUID
repeat_rule_id UUID
location_id UUID
created_by TEXT not null
ai_origin_id UUID
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
completed_at TIMESTAMPTZ
deleted_at TIMESTAMPTZ
```

Types:

- task.
- event.
- routine.
- reminder.
- focus_session.
- break.

Rules:

- `timeline_items` powers Today, Calendar, widgets, and Live Activities.
- Type-specific data can live in related tables.
- Unscheduled tasks have no `start_at`.
- Items with `start_at` and `duration_minutes` should derive or validate `end_at`.
- `created_by` distinguishes user, system, AI, and import.

## Tasks

`tasks` stores task-specific metadata.

Fields:

```text
id UUID primary key
timeline_item_id UUID unique not null
user_id UUID not null
inbox_state TEXT
estimate_source TEXT
actual_duration_minutes INTEGER
completion_behavior TEXT
notes TEXT
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
```

Rules:

- Task schedule fields live on `timeline_items`.
- Task details that do not apply to events live here.
- Actual duration may come from focus sessions or manual edits.

## Events

`events` stores event-specific metadata.

Fields:

```text
id UUID primary key
timeline_item_id UUID unique not null
user_id UUID not null
calendar_source_id UUID
external_event_id TEXT
is_all_day BOOLEAN not null
is_read_only BOOLEAN not null
attendees JSONB
provider_metadata JSONB
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
```

Rules:

- Imported events may be read-only.
- Provider metadata should be minimized.
- Calendar event edits must respect source permissions.

## Routines

`routines` defines repeating structured sequences.

Fields:

```text
id UUID primary key
user_id UUID not null
name TEXT not null
description TEXT
category_id UUID
repeat_rule JSONB
default_start_time TIME
default_duration_minutes INTEGER
is_active BOOLEAN not null
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

`routine_steps`:

```text
id UUID primary key
routine_id UUID not null
user_id UUID not null
title TEXT not null
duration_minutes INTEGER
sort_order INTEGER not null
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
```

Rules:

- Routine definitions are distinct from generated occurrences.
- Generated occurrences should reference their routine.

## Subtasks

`subtasks` stores task checklist items.

Fields:

```text
id UUID primary key
task_id UUID not null
user_id UUID not null
title TEXT not null
status TEXT not null
sort_order INTEGER not null
completed_at TIMESTAMPTZ
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Subtasks are ordered.
- Completing all subtasks may optionally complete parent task according to preference.

## Reminders

`reminders` stores notification triggers.

Fields:

```text
id UUID primary key
user_id UUID not null
timeline_item_id UUID
trigger_type TEXT not null
trigger_at TIMESTAMPTZ
offset_minutes INTEGER
location_id UUID
status TEXT not null
delivered_at TIMESTAMPTZ
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Trigger types:

- at_time.
- before_start.
- deadline.
- location_arrival.
- location_departure.

## Attachments

`attachments` stores metadata for files, URLs, photos, or voice notes.

Fields:

```text
id UUID primary key
user_id UUID not null
timeline_item_id UUID
type TEXT not null
name TEXT
url TEXT
storage_path TEXT
mime_type TEXT
size_bytes INTEGER
metadata JSONB
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Storage paths must be user-scoped.
- Attachment failure should not corrupt the parent task.

## Locations

`locations` stores reusable or item-specific location data.

Fields:

```text
id UUID primary key
user_id UUID not null
name TEXT
address TEXT
latitude DOUBLE PRECISION
longitude DOUBLE PRECISION
provider_place_id TEXT
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Location data is sensitive.
- Location should be stored only when user chooses location behavior.

## Calendar Sources

`calendar_sources` stores connected calendar providers and calendars.

Fields:

```text
id UUID primary key
user_id UUID not null
provider TEXT not null
external_calendar_id TEXT
name TEXT not null
color TEXT
is_visible BOOLEAN not null
is_read_only BOOLEAN not null
sync_status TEXT not null
last_synced_at TIMESTAMPTZ
error_message TEXT
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Provider tokens should not live in this table unless encrypted and server-only.
- Source visibility affects Calendar and Today display.

## Focus Sessions

`focus_sessions` stores execution history.

Fields:

```text
id UUID primary key
user_id UUID not null
timeline_item_id UUID
task_id UUID
mode TEXT not null
status TEXT not null
planned_duration_minutes INTEGER
actual_duration_minutes INTEGER
started_at TIMESTAMPTZ
ended_at TIMESTAMPTZ
paused_duration_minutes INTEGER
interruption_count INTEGER
completed_task BOOLEAN
metadata JSONB
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Focus sessions feed Insights.
- Deleting a task should not automatically erase focus history unless user deletes history.

## Focus Journal Entries

`focus_journal_entries` stores optional post-session reflections.

Fields:

```text
id UUID primary key
user_id UUID not null
focus_session_id UUID not null
notes TEXT
energy_level INTEGER
mood TEXT
distractions TEXT
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Journal content is sensitive.
- AI summaries must respect AI privacy settings.

## AI Proposals

`ai_proposals` stores previewable AI-generated changes.

Fields:

```text
id UUID primary key
user_id UUID not null
type TEXT not null
status TEXT not null
prompt TEXT
summary TEXT
reasoning_summary TEXT
confidence TEXT
expires_at TIMESTAMPTZ
applied_at TIMESTAMPTZ
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

`ai_proposal_items`:

```text
id UUID primary key
proposal_id UUID not null
user_id UUID not null
action TEXT not null
target_type TEXT not null
target_id UUID
before_data JSONB
after_data JSONB
status TEXT not null
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
```

Rules:

- AI proposals are drafts until user applies them.
- Applied proposals should be auditable and undoable where feasible.
- Do not store full private reasoning if not needed.

## Notifications

`notifications` stores scheduled and delivered notification records where needed.

Fields:

```text
id UUID primary key
user_id UUID not null
timeline_item_id UUID
type TEXT not null
status TEXT not null
scheduled_for TIMESTAMPTZ
delivered_at TIMESTAMPTZ
action_taken TEXT
metadata JSONB
created_at TIMESTAMPTZ not null
updated_at TIMESTAMPTZ not null
deleted_at TIMESTAMPTZ
```

Rules:

- Notification content should respect privacy settings.
- Local device scheduling may not require every notification to be server persisted.

## Sync Events

`sync_events` stores change metadata for troubleshooting and conflict resolution.

Fields:

```text
id UUID primary key
user_id UUID not null
entity_type TEXT not null
entity_id UUID not null
operation TEXT not null
device_id TEXT
client_timestamp TIMESTAMPTZ
server_timestamp TIMESTAMPTZ not null
metadata JSONB
```

Rules:

- Sync events support debugging and conflict resolution.
- Retention should be limited.

## Indexing Requirements

Required query patterns:

- User's Today timeline by `user_id`, `start_at`, `deleted_at`.
- User's date range schedule.
- Unscheduled Inbox tasks.
- Active focus session.
- Calendar source sync.
- Tasks by category.
- Tasks by status.
- Upcoming reminders.
- Focus sessions by date range.
- AI proposals by status.

Indexes should support these patterns without over-indexing every column.

## Row Level Security

RLS policy principles:

- Users can select only rows where `user_id` belongs to them.
- Users can insert rows only for themselves.
- Users can update only their own rows.
- Users can soft-delete only their own rows.
- Service role can perform trusted sync and AI workflows.

Tables without direct `user_id` should either add it or enforce access through parent joins carefully. Prefer adding `user_id` for simpler RLS and performance.

## Soft Deletion

Most user data should use `deleted_at`.

Soft deletion supports:

- Undo.
- Sync reconciliation.
- Recurring series behavior.
- Audit of AI-applied changes.

Hard deletion is required for account deletion according to data policy.

## Offline And Sync

The database contract must support offline-first clients.

Requirements:

- Client-generated UUIDs.
- `created_at` and `updated_at`.
- Soft deletion.
- Conflict detection.
- Pending sync states.
- Idempotent writes.
- Server reconciliation.

Client should be able to create, edit, complete, and reschedule Chrono-owned tasks offline.

## Realtime

Realtime is useful for:

- Multi-device task updates.
- Active focus session continuity.
- Calendar sync status.
- AI proposal completion.
- Notification action sync.

Realtime should not be required for core local usability.

## Data Retention

Retention policies should be defined for:

- Deleted tasks.
- Sync events.
- AI proposals.
- Notification logs.
- Focus journal entries.
- Account deletion.

Privacy should favor minimizing retained sensitive data.

## Decision Summary

Chrono's database should:

- Use one shared schedule model centered on `timeline_items`.
- Store task, event, routine, reminder, focus, AI, notification, and integration data with user ownership.
- Support RLS, offline-first behavior, sync, soft deletion, realtime, and AI proposal previews.
- Treat external calendar data and location data as sensitive.
- Preserve history needed for Insights without creating privacy risk.

