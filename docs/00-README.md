# Chrono Product Specification

Chrono is an AI-powered daily planner for iPhone-first productivity. It combines tasks, calendar events, routines, reminders, focus sessions, widgets, Live Activities, analytics, and intelligent scheduling into one calm, timeline-centered product.

This repository is the product and architecture source of truth for Chrono. It is not an implementation repository. It exists so future design, mobile, backend, AI, QA, and deployment work can be generated from a coherent specification instead of from scattered prompts.

## Repository Purpose

This repository defines what Chrono is, how it should feel, how it should behave, how it should be structured, and how future implementation work should interpret product decisions.

The goal is to create documentation detailed enough that a senior engineer or AI coding agent can implement Chrono without inventing missing product behavior, visual systems, screen hierarchy, data concepts, or interaction rules.

The documentation should be treated as living product infrastructure. When a decision changes, update the relevant document and preserve consistency across the entire repository.

## Non-Implementation Rule

This repository must not contain application code.

Allowed content:

- Product requirements.
- UX specifications.
- Screen behavior.
- Design system decisions.
- Motion and haptic rules.
- Data models and database specifications.
- API contracts.
- State management architecture.
- Build plans.
- Testing strategy.
- AI agent instructions.

Disallowed content:

- React Native components.
- Expo app scaffolding.
- Supabase migrations intended to run directly.
- Production source files.
- Package manifests for an application.
- Generated UI prototypes unless explicitly stored as reference material.

Chrono should be specified before it is built. Future implementation repositories must refer back to this one.

## Product Direction

Chrono is not a clone of Structured. It is a next-generation planner inspired by Structured.app, Things 3, Apple Calendar, Apple Reminders, Craft, Linear, Notion, and Apple's modern Human Interface Guidelines.

The operating thesis is:

> Do not manage tasks. Manage your time.

Every task exists in relation to time. Every event occupies time. Every routine has a place. Every focus session should emerge from the user's actual schedule. The product should help users build realistic days instead of endless to-do lists.

Chrono should feel:

- Native.
- Calm.
- Fast.
- Tactile.
- Intelligent.
- Premium.
- Personal.
- Trustworthy.

The app should avoid becoming a dense productivity dashboard. It should give the user confidence about the day ahead, not pressure them with more data than they can act on.

## Source Of Truth From The Initial Design Conversation

The first design direction established these core decisions:

- Start with a documentation repository before building the app.
- Treat Chrono as a production-quality iOS-first product, not a quick prototype.
- Use a timeline-first model inspired by Structured, but improve it with richer AI planning, calendar zooming, focus experiences, analytics, widgets, and native platform integrations.
- Keep the documentation comprehensive enough for AI-assisted development.
- Do not generate application code until the specification is mature.
- Prefer a React Native and Expo implementation later, rather than a web app wrapped as native.
- Maintain three eventual project areas: `chrono-specs`, `chrono-mobile`, and `chrono-design-system`.

The recommended eventual implementation stack is:

- React Native.
- Expo.
- Expo Router.
- TypeScript.
- NativeWind.
- React Native Reanimated.
- React Native Gesture Handler.
- React Native Skia.
- Expo GlassEffect or equivalent native glass APIs as they mature.
- Zustand.
- TanStack Query.
- Supabase.

This repository documents that future application. It does not create it.

## Documentation Structure

The intended documentation structure is:

```text
docs/
  00-README.md
  01-product-vision.md
  02-design-principles.md
  03-design-system.md
  04-information-architecture.md
  05-navigation.md
  06-user-flows.md
  07-authentication.md
  08-onboarding.md
  09-today-screen.md
  10-task-system.md
  11-calendar.md
  12-focus-mode.md
  13-insights.md
  14-settings.md
  15-ai-assistant.md
  16-notifications.md
  17-live-activities.md
  18-watch-app.md
  19-database.md
  20-api.md
  21-component-library.md
  22-motion-system.md
  23-design-tokens.md
  24-state-management.md
  25-folder-structure.md
  26-development-rules.md
  27-build-roadmap.md
  28-testing.md
  29-deployment.md
  30-future-roadmap.md
  31-ai-agent-instructions.md
```

Only documents that contain real source-of-truth content should be created. Empty placeholder files should not be added.

## Recommended Reading Order

Read the documents in numeric order.

The product and design documents establish the user experience. The engineering documents should not contradict them. If engineering requirements reveal that a product behavior is impossible, expensive, or unsafe, the product document should be updated explicitly rather than silently weakened during implementation.

## Documentation Standards

Every document should be:

- Specific enough to guide implementation.
- Internally consistent with prior documents.
- Written as a decision record, not brainstorming.
- Clear about what is in scope and what is deferred.
- Explicit about states, variants, edge cases, and accessibility.
- Conservative where user trust, privacy, sync, notifications, or AI behavior is involved.

Avoid vague requirements like:

- "Make it beautiful."
- "Add animations."
- "Use AI."
- "Support settings."
- "Create a modern dashboard."

Replace them with concrete specifications:

- What the user sees.
- What the user can do.
- What the system does automatically.
- What data is required.
- What happens when data is missing.
- What happens offline.
- What happens when permissions are denied.
- What accessibility behavior is required.
- What motion and haptic behavior is expected.

## Product Pillars

Chrono is organized around five product pillars.

### 1. Timeline First

The Today screen is the heart of the product. It should show the user's day as a calm, scannable timeline with current progress, upcoming work, free time, completed tasks, and AI suggestions.

### 2. Intelligent Scheduling

AI should help users plan their day, estimate task duration, break work into subtasks, detect conflicts, move unfinished work, create routines, and recommend better task order. AI should assist without taking control away from the user.

### 3. Native Feeling

The app should feel like it belongs on iOS. It should use safe areas correctly, feel tactile, support haptics, respect accessibility preferences, use smooth gestures, and integrate deeply with platform capabilities such as widgets, Live Activities, Dynamic Island, Apple Calendar, Apple Reminders, Siri Shortcuts, and Apple Watch.

### 4. Focus As An Environment

Focus mode should not be only a timer. It should be a distraction-reduced workspace with task context, ambient options, progress, break guidance, session history, and thoughtful analytics.

### 5. Insight Without Shame

Insights should help users understand time patterns without turning productivity into punishment. The product should explain where time went, which habits are improving, when focus is easiest, and how to plan better weeks.

## Primary Experiences

Chrono has five primary tabs:

```text
Today
Calendar
Focus
Insights
Settings
```

A floating center action button provides quick creation from major product surfaces.

### Today

The user's default home. It answers:

- What am I doing now?
- What is coming next?
- How much free time do I have today?
- What should I adjust?

### Calendar

A zoomable view of the same underlying schedule. Agenda, day, three-day, week, month, and year views are visualizations of the same data, not separate planning systems.

### Focus

A dedicated environment for doing one thing at a time. It includes timers, ambient scenes, task context, session scoring, break guidance, Live Activities, Dynamic Island behavior, and focus history.

### Insights

A reflective analytics area that explains patterns across tasks, time allocation, categories, focus sessions, routines, completion, interruptions, and planning accuracy.

### Settings

The place for account, appearance, AI behavior, calendar integrations, reminders, notifications, privacy, subscriptions, widgets, Live Activities, Apple Watch, data export, and advanced preferences.

## Universal Item Model

Chrono should treat scheduled objects as timeline items. The specific database and TypeScript contracts will be documented later, but the product model begins with a universal concept:

```text
TimelineItem
  id
  user
  title
  description
  type
  startTime
  endTime
  duration
  status
  priority
  category
  repeatRule
  calendarSource
  location
  attachments
  color
  icon
  createdAt
  updatedAt
```

Supported item types:

- Task.
- Event.
- Routine.
- Reminder.
- Focus Session.
- Break.

Unscheduled tasks live in the Inbox until assigned time or intentionally left unscheduled.

## Product Quality Bar

Chrono should be built to a portfolio-quality standard.

The quality bar includes:

- Capture a simple task in under 5 seconds.
- Schedule a task with one drag.
- Understand today's plan at a glance.
- Start focus from the current task with minimal friction.
- See free time without doing mental math.
- Trust AI suggestions because they are explainable and reversible.
- Use the app offline without feeling broken.
- Recover gracefully from sync conflicts.
- Respect accessibility preferences by default.
- Avoid visual clutter even when the day is full.

## AI Behavior Principles

AI in Chrono should be helpful, restrained, and transparent.

AI may:

- Parse natural language task input.
- Estimate durations.
- Suggest schedules.
- Find free time.
- Detect conflicts.
- Break tasks into subtasks.
- Recommend routines.
- Move unfinished work.
- Suggest breaks.
- Explain productivity patterns.
- Produce daily and weekly summaries.

AI must not:

- Change the user's schedule without confirmation.
- Hide meaningful tradeoffs.
- Overwrite manual choices silently.
- Generate guilt-based language.
- Reveal private schedule details in notifications without user permission.
- Make unsupported medical, legal, or financial claims.

Every AI action that changes schedule data must be undoable.

## Design Language Baseline

The design direction is modern Apple-inspired productivity:

- Liquid glass surfaces.
- Calm layered backgrounds.
- Neutral cards with category accents.
- High contrast typography.
- Large whitespace where it improves comprehension.
- Tight, precise information hierarchy.
- Smooth shared-element transitions.
- Native haptics.
- Motion that communicates hierarchy.

Chrono should not become visually dominated by saturated gradients, decorative blobs, or marketing-page aesthetics. It should look like a tool people can live in every day.

## Accessibility Baseline

Chrono must support:

- VoiceOver.
- Dynamic Type.
- High Contrast.
- Reduce Motion.
- Reduce Transparency where platform settings require it.
- Color-blind safe palette options.
- Large touch targets, minimum 44 by 44 points.
- Clear focus states for iPad keyboard navigation.
- Non-color cues for priority, conflict, completion, and overdue states.

Accessibility is not a polish task. Every feature document must include accessibility requirements.

## Performance Baseline

The product experience should target:

- Cold start under 1.5 seconds on modern devices.
- Screen transitions under 300 ms for ordinary tab changes.
- 60 fps minimum.
- 120 fps on ProMotion devices where possible.
- Smooth timeline scrolling with thousands of tasks.
- Optimistic updates for task edits.
- Offline-first behavior with background sync.
- Battery-conscious background activity.

These goals will be refined in the performance and testing documents.

## Build Philosophy

Do not scaffold the entire app from this repository.

The recommended build sequence is:

1. Finish the product and UX specification.
2. Finish design system and motion documentation.
3. Finish engineering architecture.
4. Freeze a versioned v1 specification.
5. Start a separate implementation repository.
6. Build one milestone at a time.
7. Require every implementation decision to trace back to documentation.

Future coding agents should be instructed:

> Read the Chrono documentation before making changes. Do not invent UI, state, data contracts, or interactions when the documentation already defines them. If the documentation is ambiguous, ask or update the specification first.

## Current Status

Created:

- `00-README.md`
- `01-product-vision.md`
- `02-design-principles.md`
- `03-design-system.md`
- `04-information-architecture.md`
- `05-navigation.md`
- `06-user-flows.md`
- `07-authentication.md`
- `08-onboarding.md`
- `09-today-screen.md`
- `10-task-system.md`
- `11-calendar.md`
- `12-focus-mode.md`
- `13-insights.md`
- `14-settings.md`
- `15-ai-assistant.md`
- `16-notifications.md`
- `17-live-activities.md`
- `18-watch-app.md`
- `19-database.md`
- `20-api.md`
- `21-component-library.md`
- `22-motion-system.md`
- `23-design-tokens.md`
- `24-state-management.md`
- `25-folder-structure.md`
- `26-development-rules.md`
- `27-build-roadmap.md`
- `28-testing.md`
- `29-deployment.md`
- `30-future-roadmap.md`
- `31-ai-agent-instructions.md`

Initial documentation structure complete:

- `00` through `31` now exist with source-of-truth content.
