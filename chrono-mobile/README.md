# Chrono Mobile

The React Native / Expo implementation of Chrono, the AI-assisted daily planner.

Product specification lives in [`../docs`](../docs). **The specs are the source of
truth** — see `docs/26-development-rules.md` and `docs/31-ai-agent-instructions.md`.

## Run

```bash
npm install
npm run ios       # or: npm start
```

## Verify

```bash
npm run typecheck   # tsc --noEmit
npm test            # node:test unit suite
```

## Current status

Roadmap reference: `docs/27-build-roadmap.md`.

Implemented:

- **Phase 1 — Foundation.** Design tokens (color, type, spacing, radius,
  elevation, motion, layers, icons), theme provider with Reduce Motion /
  Reduce Transparency support, glass materials with solid fallbacks, icon set,
  haptics, and the primitive component library.
- **Phase 1 — App shell.** Five-tab floating navigation, floating action
  button, sheet host, toast host with undo.
- **Phase 2 — Local schedule core.** Task model, local creation and editing,
  categories, priorities, recurrence, subtasks, and AsyncStorage persistence.
- **Phase 2 — Today.** Timeline with hour labels, current time indicator,
  duration-scaled task cards, free time blocks, needs-attention region,
  completed section, empty state, and useful default scroll position.
- **Phase 2 — Quick Add.** Deterministic natural-language parsing with a live
  preview, one follow-up question when ambiguous, and Inbox fallback.
- **Phase 3 — Calendar.** Agenda, Day, Week and Month views over the shared
  timeline model.
- **Phase 6 — Focus.** Timer, Pomodoro, Stopwatch and Flow modes with
  timestamp-derived elapsed time, pause/resume, session history.
- **Phase 7 — Insights.** Daily and weekly review, category time allocation,
  completion rate, focus totals.
- **Phase 8 — Settings.** Appearance, planning window, AI, notifications,
  haptics, accessibility status, data, and a separated danger zone.

Deliberately deferred (see roadmap):

- Supabase backend, auth and multi-device sync (Phase 4).
- Remote AI planning: Plan My Day, conflict resolution AI (Phase 5).
- Drag-to-reschedule and resize gestures (Phase 3, Milestone 7).
- Notifications delivery, widgets, Live Activities, Apple Watch (Phase 8).

## Structure

Follows `docs/25-folder-structure.md`:

```text
src/
  app/          Expo Router routes (thin; compose feature screens)
  components/   primitives, layout, feedback
  design/       tokens, theme, materials, typography, icons, haptics
  features/     today, timeline, tasks
  hooks/
  state/        zustand stores + persistence
  types/
  utils/        dates, duration
  tests/        unit, fixtures
```

## Conventions

- Components use semantic tokens only — never raw colors or arbitrary spacing.
- Every gesture has an accessible alternative; icon-only controls always carry
  a VoiceOver label.
- Priority, conflict and status are never communicated by color alone.
- Derived state (current task, free time, conflicts) is computed, never stored.
- Date math lives in `src/utils/dates` and is covered by unit tests.
