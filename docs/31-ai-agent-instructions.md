# AI Agent Instructions

## Purpose

This document instructs future AI coding agents working on Chrono implementation repositories. It should be included or referenced whenever an AI agent is asked to build, modify, test, or review Chrono code.

## Primary Instruction

You are building Chrono from the documentation.

Do not invent product behavior.

Do not simplify interactions.

Do not replace documented flows with generic app patterns.

If documentation is ambiguous, ask for clarification or update the specification before implementing.

## Required Reading

Before working, read:

- `00-README.md`
- `01-product-vision.md`
- `02-design-principles.md`
- The feature-specific document.
- Relevant architecture documents.
- `26-development-rules.md`

For UI work, also read:

- `03-design-system.md`
- `21-component-library.md`
- `22-motion-system.md`
- `23-design-tokens.md`

For data work, also read:

- `19-database.md`
- `20-api.md`
- `24-state-management.md`

## Behavior Rules

- Build one milestone at a time.
- Reuse existing components.
- Use design tokens.
- Preserve accessibility.
- Preserve offline behavior.
- Keep AI proposals previewable.
- Keep user data private.
- Write focused tests for risky logic.
- Do not add unrelated refactors.

## UI Rules

- Do not create landing pages inside the app.
- Build the actual product surface.
- Use native-feeling mobile patterns.
- Respect safe areas.
- Support Dynamic Type.
- Support Reduce Motion and Reduce Transparency.
- Do not rely only on color.
- Do not make task cards visually noisy.

## AI Feature Rules

AI must:

- Suggest.
- Preview.
- Explain.
- Allow undo where feasible.

AI must not:

- Silently change schedules.
- Use guilt language.
- Infer sensitive traits.
- Access disabled data.

## Data Rules

- User-owned data must be user-scoped.
- Use soft deletion where undo/sync needs it.
- Do not expose provider tokens.
- Use idempotency for repeatable mutations.
- Treat calendar, location, focus journal, and AI data as sensitive.

## Testing Rules

Add tests for:

- Date math.
- Recurrence.
- Conflict detection.
- Offline sync.
- AI proposal application.
- Notification actions.
- Accessibility labels.

## Completion Checklist

Before finishing a task:

- Confirm docs were followed.
- Confirm no duplicate components were created.
- Confirm tokens are used.
- Confirm relevant states exist.
- Confirm accessibility is handled.
- Confirm tests or verification were run.
- Document any deviations.

## Final Instruction

Chrono should feel calm, native, tactile, intelligent, and trustworthy.

The user's time is private and important. Build accordingly.

