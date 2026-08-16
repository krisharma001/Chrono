# Chrono

The React Native / Expo implementation of Chrono, the AI-assisted daily planner.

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

## Features & Status

### Implemented Features:

- **Foundation:** Design tokens (color, type, spacing, radius, elevation, motion, layers, icons), theme provider with Reduce Motion / Reduce Transparency support, glass materials with solid fallbacks, icon set, haptics, and the primitive component library.
- **App Shell:** Five-tab floating navigation, floating action button, sheet host, toast host with undo.
- **Local Schedule Core:** Task model, local creation and editing, categories, priorities, recurrence, subtasks, and AsyncStorage persistence.
- **Today View:** Timeline with hour labels, current time indicator, duration-scaled task cards, free time blocks, needs-attention region, completed section, empty state, and useful default scroll position.
- **Quick Add:** Deterministic natural-language parsing with a live preview, one follow-up question when ambiguous, and Inbox fallback.
- **Calendar:** Agenda, Day, Week and Month views over the shared timeline model.
- **Focus Mode:** Timer, Pomodoro, Stopwatch and Flow modes with timestamp-derived elapsed time, pause/resume, session history.
- **Insights:** Daily and weekly review, category time allocation, completion rate, focus totals.
- **Settings:** Appearance, planning window, AI, notifications, haptics, accessibility status, data, and a separated danger zone.
- **Direct Manipulation:** Five-minute drag rescheduling, duration resizing, conflict previews, haptic feedback, and VoiceOver scheduling actions on Today and Calendar Day.

### Upcoming Features:

- Supabase backend, authentication, and multi-device sync.
- Remote AI planning: Plan My Day, conflict resolution AI.
- Notifications delivery, widgets, Live Activities, and Apple Watch companion app.

## Project Structure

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
- Every gesture has an accessible alternative; icon-only controls always carry a VoiceOver label.
- Priority, conflict, and status are never communicated by color alone.
- Derived state (current task, free time, conflicts) is computed, never stored.
- Date math lives in `src/utils/dates` and is covered by unit tests.

