# Chrono

The React Native / Expo implementation of Chrono, the AI-assisted daily planner.

## Run

```bash
npm install
npm run ios       # or: npm start
```

## Backend Setup (optional)

Chrono runs fully offline with no configuration. To enable accounts and sync,
copy the example env file and add your Supabase project credentials:

```bash
cp chrono-mobile/.env.example chrono-mobile/.env
```

```text
EXPO_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon or publishable key>
```

Apply the schema with the Supabase CLI (`supabase db push`) or by running the
files in `supabase/migrations/` in order. Enable the Apple and Google providers
in the Supabase dashboard and add `chrono://auth/callback` as a redirect URL.

Without these variables the app skips the sign-in screen entirely and stays
local-only, so no credentials are required for development.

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
- **Backend Foundation:** Supabase Postgres schema for the shared timeline model with per-user Row Level Security, indexes, profile and category bootstrap on signup, and realtime publication.
- **Authentication:** Apple, Google, and email sign-in with keychain-backed sessions, password reset without account enumeration, foreground-only token refresh, an Account section in Settings, and an "Explore First" local-only path that never blocks the app.

### Upcoming Features:

- Multi-device sync: pushing local changes, pending sync indicators, and conflict resolution.
- Remote AI planning: Plan My Day, conflict resolution AI.
- Notifications delivery, widgets, Live Activities, and Apple Watch companion app.

## Project Structure

```text
src/
  app/          Expo Router routes (thin; compose feature screens)
  components/   primitives, layout, feedback
  design/       tokens, theme, materials, typography, icons, haptics
  features/     today, timeline, tasks, auth
  hooks/
  services/     supabase client, config, database types
  state/        zustand stores + persistence
  types/
  utils/        dates, duration, ids
  tests/        unit, fixtures

supabase/
  migrations/   ordered SQL schema, RLS policies, and triggers
```

## Conventions

- Components use semantic tokens only — never raw colors or arbitrary spacing.
- Every gesture has an accessible alternative; icon-only controls always carry a VoiceOver label.
- Priority, conflict, and status are never communicated by color alone.
- Derived state (current task, free time, conflicts) is computed, never stored.
- Date math lives in `src/utils/dates` and is covered by unit tests.
- Durable records use client-generated UUIDs so offline writes keep their identity after sync.
- Every user-owned table carries `user_id` and is protected by Row Level Security.
- Secrets never enter the repository; credentials come from `EXPO_PUBLIC_*` variables.

