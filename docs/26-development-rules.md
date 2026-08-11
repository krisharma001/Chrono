# Development Rules

## Purpose

This document defines the rules future development agents and engineers must follow when implementing Chrono. It exists to prevent inconsistent UI, duplicated logic, premature scope expansion, and violations of the product specification.

This repository is documentation-only. These rules apply to future implementation repositories.

## Prime Rule

The Chrono documentation is the source of truth.

Before implementing a feature, read the relevant docs. If documentation is ambiguous, update the specification or ask for clarification before inventing behavior.

## Non-Negotiable Rules

- Do not invent product behavior that conflicts with docs.
- Do not simplify interactions without documenting the tradeoff.
- Do not create duplicate components.
- Do not hardcode colors, spacing, typography, radii, shadows, or motion values.
- Do not make AI silently change meaningful schedule data.
- Do not rely on gestures without accessible alternatives.
- Do not treat offline support as an afterthought.
- Do not ship screens without loading, empty, error, offline, and permission states where relevant.

## Specification Reading Rule

Before coding a feature:

1. Read `00-README.md`.
2. Read the relevant product document.
3. Read the relevant design system/component docs.
4. Read relevant database/API/state docs.
5. Implement only the requested milestone.

Example:

For Today timeline implementation, read:

- `09-today-screen.md`
- `10-task-system.md`
- `11-calendar.md` where schedule behavior overlaps.
- `21-component-library.md`
- `22-motion-system.md`
- `23-design-tokens.md`
- `24-state-management.md`

## Component Rules

- Search for an existing component before creating a new one.
- Product components should compose primitives.
- Primitives must not contain product-specific business logic.
- Task behavior must be shared between Today and Calendar.
- Editor surfaces should reuse Task Editor rather than creating one-off forms.
- Components must support required states.

Required states:

- Default.
- Loading.
- Empty where applicable.
- Error.
- Disabled.
- Pressed.
- Focused.
- Offline or pending sync where applicable.

## Design Token Rules

- Use semantic tokens.
- Do not hardcode raw color values in product components.
- Do not invent spacing outside the spacing scale without adding a token.
- Light and dark mode must be handled together.
- Reduce Transparency fallbacks must exist for glass surfaces.
- Reduce Motion alternatives must exist for major motion.

## Accessibility Rules

Every feature must support:

- VoiceOver.
- Dynamic Type.
- Minimum touch targets.
- High Contrast.
- Reduce Motion.
- Reduce Transparency.
- Non-color state cues.

Gesture actions must have menu or button alternatives.

Do not rely only on color for:

- Priority.
- Conflict.
- Completion.
- Overdue.
- AI-generated state.
- Calendar source.

## AI Rules

AI may suggest, preview, and explain.

AI must not:

- Silently rearrange schedules.
- Apply meaningful changes without confirmation.
- Make unsupported personal claims.
- Use guilt language.
- Access data when AI is disabled.

AI proposals must be previewable and undoable where feasible.

## Data Rules

- Every user-owned row must be user-scoped.
- Use soft deletion where undo or sync requires it.
- Preserve history needed for Insights.
- Do not expose provider tokens to clients.
- Treat calendar, location, journal, and focus data as sensitive.
- Use idempotency for replayable mutations.

## Offline Rules

Core actions must work offline:

- Create task.
- Edit Chrono-owned task.
- Complete task.
- Reschedule task.
- Start local focus session.
- View cached schedule.

Offline limitations must be visible and recoverable.

## Performance Rules

Implementation must preserve:

- Fast Today load.
- Smooth timeline scroll.
- Responsive drag and resize.
- Stable timer updates.
- Efficient calendar range loading.
- Cached Insights where needed.

Do not render unbounded task history in active screens.

## Testing Rules

High-risk areas require tests:

- Date math.
- Time zones.
- Recurrence.
- Conflict detection.
- AI proposal application.
- Offline sync.
- RLS/security policies.
- Notification actions.
- Accessibility labels.

## Scope Rules

Build one milestone at a time.

Do not scaffold the entire app in one pass.

Do not add features not represented in the documentation unless explicitly requested.

If a feature seems necessary but undocumented, document it first.

## Review Checklist

Before completing implementation work:

- Does it match the relevant docs?
- Does it reuse existing components?
- Does it use tokens?
- Does it support accessibility?
- Does it handle loading, empty, error, offline, and permission states?
- Does it preserve user control?
- Does it avoid unapproved AI behavior?
- Does it include focused tests for risky logic?

## Decision Summary

Chrono development must be documentation-driven, component-consistent, token-based, accessible, offline-aware, privacy-conscious, and milestone-scoped.

