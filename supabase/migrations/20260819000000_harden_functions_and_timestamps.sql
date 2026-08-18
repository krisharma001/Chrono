-- Chrono: function hardening + updated_at maintenance
-- Target: PostgreSQL / Supabase
-- Reference: docs/19-database.md ("Security Principles", "Offline And Sync")
--
-- Follow-up to 20260816000000_init.sql. Kept as a separate migration because
-- the initial migration may already be applied.
--
-- 1. SECURITY DEFINER functions run with the owner's privileges. Without a
--    pinned search_path a caller can prepend a schema they control and hijack
--    an unqualified name. Both functions are pinned and stripped of PUBLIC
--    execute where appropriate.
-- 2. The schema declares updated_at everywhere but nothing maintained it, so
--    every row kept its original value. Sync conflict detection compares
--    updated_at, so this must be enforced by the database rather than trusted
--    from a client.

-- =========================================================================
-- 1. Pin search_path on SECURITY DEFINER functions
-- =========================================================================

CREATE OR REPLACE FUNCTION public.get_my_profile_id()
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public, pg_temp
AS $$
  SELECT id FROM public.profiles WHERE auth_user_id = auth.uid() LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  new_profile_id UUID;
BEGIN
  INSERT INTO public.profiles (auth_user_id, display_name, avatar_url, timezone, locale)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data->>'full_name',
      NEW.raw_user_meta_data->>'display_name',
      NEW.email
    ),
    NEW.raw_user_meta_data->>'avatar_url',
    COALESCE(NEW.raw_user_meta_data->>'timezone', 'UTC'),
    NEW.raw_user_meta_data->>'locale'
  )
  -- Signup must never fail because bootstrap ran twice.
  ON CONFLICT (auth_user_id) DO NOTHING
  RETURNING id INTO new_profile_id;

  IF new_profile_id IS NULL THEN
    SELECT id INTO new_profile_id FROM public.profiles WHERE auth_user_id = NEW.id;
  END IF;

  INSERT INTO public.user_preferences (user_id, planning_style, ai_enabled, ai_apply_mode)
  VALUES (new_profile_id, 'balanced', true, 'proposal')
  ON CONFLICT (user_id) DO NOTHING;

  -- Default categories are materialized per user so customization is safe.
  INSERT INTO public.categories (user_id, name, is_default, sort_order)
  SELECT new_profile_id, name, true, sort_order
  FROM (
    VALUES
      ('Work', 1), ('Study', 2), ('Health', 3), ('Fitness', 4),
      ('Personal', 5), ('Meetings', 6), ('Travel', 7), ('Finance', 8),
      ('Shopping', 9), ('Reading', 10), ('Entertainment', 11)
  ) AS defaults(name, sort_order)
  WHERE NOT EXISTS (
    SELECT 1 FROM public.categories WHERE user_id = new_profile_id
  );

  RETURN NEW;
END;
$$;

-- Only the auth trigger and RLS policies should invoke these.
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;

-- =========================================================================
-- 2. Maintain updated_at on every audited table
-- =========================================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at := now();
  -- created_at is immutable once written.
  NEW.created_at := OLD.created_at;
  RETURN NEW;
END;
$$;

DO $$
DECLARE
  target TEXT;
BEGIN
  FOREACH target IN ARRAY ARRAY[
    'profiles',
    'user_preferences',
    'categories',
    'timeline_items',
    'tasks',
    'events',
    'routines',
    'routine_steps',
    'subtasks',
    'locations',
    'reminders',
    'attachments',
    'calendar_sources',
    'focus_sessions',
    'focus_journal_entries',
    'ai_proposals',
    'ai_proposal_items',
    'notifications'
  ]
  LOOP
    EXECUTE format(
      'DROP TRIGGER IF EXISTS set_updated_at ON public.%I',
      target
    );
    EXECUTE format(
      'CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.%I
         FOR EACH ROW EXECUTE FUNCTION public.set_updated_at()',
      target
    );
  END LOOP;
END;
$$;

-- =========================================================================
-- 3. Data integrity guards
-- =========================================================================

-- A scheduled item must not end before it starts.
ALTER TABLE public.timeline_items
  DROP CONSTRAINT IF EXISTS timeline_items_end_after_start;
ALTER TABLE public.timeline_items
  ADD CONSTRAINT timeline_items_end_after_start
  CHECK (end_at IS NULL OR start_at IS NULL OR end_at >= start_at);

ALTER TABLE public.timeline_items
  DROP CONSTRAINT IF EXISTS timeline_items_duration_positive;
ALTER TABLE public.timeline_items
  ADD CONSTRAINT timeline_items_duration_positive
  CHECK (duration_minutes IS NULL OR duration_minutes > 0);

-- One category name per user (excluding soft-deleted rows).
CREATE UNIQUE INDEX IF NOT EXISTS categories_user_name_unique
  ON public.categories (user_id, lower(name))
  WHERE deleted_at IS NULL;

-- Inbox lookup: tasks with no scheduled start.
CREATE INDEX IF NOT EXISTS idx_timeline_items_inbox
  ON public.timeline_items (user_id, created_at)
  WHERE start_at IS NULL AND deleted_at IS NULL;
