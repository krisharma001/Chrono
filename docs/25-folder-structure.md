# Folder Structure

## Purpose

This document defines the recommended future implementation folder structure for Chrono. This repository remains documentation-only, but future implementation repositories should use this document to organize code consistently.

This document is a specification, not a scaffold. Do not create app source files in this repository.

## Folder Structure Thesis

Chrono should organize implementation around product domains and reusable systems.

The structure should make it obvious where to find:

- App routes.
- Components.
- Timeline behavior.
- Task logic.
- Calendar logic.
- Focus logic.
- AI workflows.
- State stores.
- API clients.
- Design tokens.
- Accessibility helpers.

Avoid dumping all UI into generic component folders without domain boundaries.

## Recommended Repository Split

Long-term project structure:

```text
chrono-specs/
chrono-mobile/
chrono-design-system/
```

This repository is `chrono-specs`.

The mobile app should live separately in `chrono-mobile`.

Reusable design tokens and components may eventually live in `chrono-design-system` if useful.

## Recommended Mobile Structure

Future React Native / Expo app:

```text
src/
  app/
  assets/
  components/
  features/
  design/
  state/
  services/
  hooks/
  lib/
  types/
  utils/
  tests/
```

## App Routes

```text
src/app/
  _layout.tsx
  (auth)/
  (onboarding)/
  (tabs)/
  modals/
```

Route groups:

- Authentication.
- Onboarding.
- Main tabs.
- Modal surfaces.

Routes should remain thin and compose feature screens.

## Components

```text
src/components/
  primitives/
  layout/
  feedback/
  forms/
```

Primitives:

- Button.
- IconButton.
- TextField.
- Toggle.
- Chip.
- Card.
- Sheet.
- Menu.

Layout:

- AppShell.
- SafeAreaPage.
- FloatingHeader.
- BottomNavigation.

Feedback:

- Toast.
- EmptyState.
- ErrorState.
- Skeleton.

## Features

```text
src/features/
  today/
  timeline/
  tasks/
  calendar/
  focus/
  insights/
  settings/
  ai/
  notifications/
  widgets/
  watch/
  onboarding/
  auth/
```

Feature folders contain product-specific components, screens, hooks, and logic.

## Feature Folder Pattern

Recommended:

```text
feature-name/
  components/
  screens/
  hooks/
  state/
  services/
  types.ts
  utils.ts
```

Avoid forcing every folder to contain every subfolder. Use only what the feature needs.

## Design System

```text
src/design/
  tokens/
  theme/
  materials/
  typography/
  motion/
  haptics/
  icons/
```

Design code should map directly to docs:

- `03-design-system.md`
- `21-component-library.md`
- `22-motion-system.md`
- `23-design-tokens.md`

## State

```text
src/state/
  stores/
  queries/
  sync/
  persistence/
```

State should follow `24-state-management.md`.

Avoid mixing durable server state with transient UI state.

## Services

```text
src/services/
  api/
  supabase/
  calendar/
  notifications/
  ai/
  sync/
  storage/
```

Services should isolate platform and network behavior from UI components.

## Types

```text
src/types/
  timeline.ts
  tasks.ts
  calendar.ts
  focus.ts
  ai.ts
  api.ts
```

Types should mirror API and database documentation.

## Utilities

```text
src/utils/
  dates/
  duration/
  recurrence/
  accessibility/
  formatting/
```

Date and recurrence utilities should be tested carefully.

## Testing Structure

```text
src/tests/
  unit/
  integration/
  accessibility/
  fixtures/
```

Tests should cover:

- Date math.
- Recurrence.
- Conflict detection.
- AI proposal application.
- Offline sync.
- Accessibility labels.

## Naming Rules

Use product names for product components:

- `TaskCard`.
- `TimelineItemCard`.
- `FocusTimer`.
- `CalendarDayTile`.

Use generic names only for primitives:

- `Button`.
- `Sheet`.
- `TextField`.

Avoid vague names:

- `Card2`.
- `NewComponent`.
- `Helper`.
- `Utils2`.

## Import Rules

Future implementation should:

- Prefer feature-local imports within a domain.
- Share only stable primitives and services globally.
- Avoid circular feature dependencies.
- Keep app routes thin.
- Keep business logic out of visual primitives.

## Decision Summary

Future Chrono implementation should:

- Keep this repository documentation-only.
- Use a separate mobile repository.
- Organize by routes, components, features, design, state, services, hooks, lib, types, utils, and tests.
- Keep feature domains clear.
- Map implementation structure back to the documentation.
- Avoid duplicate components and mixed state responsibilities.

