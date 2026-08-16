-- Chrono Database Initialization Migration
-- Target: PostgreSQL / Supabase
-- Reference: docs/19-database.md

-- =========================================================================
-- 1. Profiles Table & Trigger for Auto-Registration
-- =========================================================================

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  timezone TEXT NOT NULL DEFAULT 'UTC',
  locale TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- RLS helper function to fetch current user's profile ID based on auth.uid()
CREATE OR REPLACE FUNCTION public.get_my_profile_id()
RETURNS UUID AS $$
  SELECT id FROM public.profiles WHERE auth_user_id = auth.uid() LIMIT 1;
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Trigger to create a user profile, preferences, and default categories upon signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  new_profile_id UUID;
BEGIN
  -- Insert into public.profiles
  INSERT INTO public.profiles (auth_user_id, display_name, avatar_url, timezone, locale)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'display_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url',
    COALESCE(NEW.raw_user_meta_data->>'timezone', 'UTC'),
    NEW.raw_user_meta_data->>'locale'
  )
  RETURNING id INTO new_profile_id;

  -- Insert into public.user_preferences
  INSERT INTO public.user_preferences (user_id, planning_style, ai_enabled, ai_apply_mode)
  VALUES (
    new_profile_id,
    'balanced',
    true,
    'proposal'
  );

  -- Materialize default categories for the new user
  INSERT INTO public.categories (user_id, name, is_default, sort_order) VALUES
    (new_profile_id, 'Work', true, 1),
    (new_profile_id, 'Study', true, 2),
    (new_profile_id, 'Health', true, 3),
    (new_profile_id, 'Fitness', true, 4),
    (new_profile_id, 'Personal', true, 5),
    (new_profile_id, 'Meetings', true, 6),
    (new_profile_id, 'Travel', true, 7),
    (new_profile_id, 'Finance', true, 8),
    (new_profile_id, 'Shopping', true, 9),
    (new_profile_id, 'Reading', true, 10),
    (new_profile_id, 'Entertainment', true, 11);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =========================================================================
-- 2. Core Tables Definitions
-- =========================================================================

-- Preferences Table
CREATE TABLE public.user_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  planning_style TEXT DEFAULT 'balanced',
  wake_time TIME,
  sleep_time TIME,
  weekend_wake_time TIME,
  weekend_sleep_time TIME,
  theme TEXT,
  timeline_density TEXT,
  ai_enabled BOOLEAN NOT NULL DEFAULT true,
  ai_apply_mode TEXT NOT NULL DEFAULT 'proposal',
  notifications_enabled BOOLEAN DEFAULT true,
  quiet_hours JSONB,
  focus_defaults JSONB,
  privacy_settings JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Categories Table
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  emoji TEXT,
  default_duration_minutes INTEGER,
  ai_scheduling_preference JSONB,
  sort_order INTEGER,
  is_default BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Timeline Items Table
CREATE TABLE public.timeline_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- e.g., task, event, routine, reminder, focus_session, break
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL,
  start_at TIMESTAMPTZ,
  end_at TIMESTAMPTZ,
  duration_minutes INTEGER,
  deadline_at TIMESTAMPTZ,
  timezone TEXT,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  priority TEXT,
  source TEXT NOT NULL DEFAULT 'local',
  source_id UUID,
  repeat_rule_id UUID,
  location_id UUID,
  created_by TEXT NOT NULL DEFAULT 'user',
  ai_origin_id UUID,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  completed_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ
);

-- Tasks Table
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timeline_item_id UUID UNIQUE NOT NULL REFERENCES public.timeline_items(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  inbox_state TEXT,
  estimate_source TEXT,
  actual_duration_minutes INTEGER,
  completion_behavior TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Events Table
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  timeline_item_id UUID UNIQUE NOT NULL REFERENCES public.timeline_items(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  calendar_source_id UUID,
  external_event_id TEXT,
  is_all_day BOOLEAN NOT NULL DEFAULT false,
  is_read_only BOOLEAN NOT NULL DEFAULT false,
  attendees JSONB,
  provider_metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Routines Table
CREATE TABLE public.routines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  repeat_rule JSONB,
  default_start_time TIME,
  default_duration_minutes INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Routine Steps Table
CREATE TABLE public.routine_steps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  routine_id UUID NOT NULL REFERENCES public.routines(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  duration_minutes INTEGER,
  sort_order INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Subtasks Table
CREATE TABLE public.subtasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES public.tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  status TEXT NOT NULL,
  sort_order INTEGER NOT NULL,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Locations Table
CREATE TABLE public.locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT,
  address TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  provider_place_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Reminders Table
CREATE TABLE public.reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  timeline_item_id UUID REFERENCES public.timeline_items(id) ON DELETE CASCADE,
  trigger_type TEXT NOT NULL,
  trigger_at TIMESTAMPTZ,
  offset_minutes INTEGER,
  location_id UUID REFERENCES public.locations(id) ON DELETE SET NULL,
  status TEXT NOT NULL,
  delivered_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Attachments Table
CREATE TABLE public.attachments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  timeline_item_id UUID REFERENCES public.timeline_items(id) ON DELETE SET NULL,
  type TEXT NOT NULL,
  name TEXT,
  url TEXT,
  storage_path TEXT,
  mime_type TEXT,
  size_bytes INTEGER,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Calendar Sources Table
CREATE TABLE public.calendar_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  external_calendar_id TEXT,
  name TEXT NOT NULL,
  color TEXT,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  is_read_only BOOLEAN NOT NULL DEFAULT false,
  sync_status TEXT NOT NULL,
  last_synced_at TIMESTAMPTZ,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Focus Sessions Table
CREATE TABLE public.focus_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  timeline_item_id UUID REFERENCES public.timeline_items(id) ON DELETE SET NULL,
  task_id UUID REFERENCES public.tasks(id) ON DELETE SET NULL,
  mode TEXT NOT NULL,
  status TEXT NOT NULL,
  planned_duration_minutes INTEGER,
  actual_duration_minutes INTEGER,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  paused_duration_minutes INTEGER,
  interruption_count INTEGER,
  completed_task BOOLEAN,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Focus Journal Entries Table
CREATE TABLE public.focus_journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  focus_session_id UUID NOT NULL REFERENCES public.focus_sessions(id) ON DELETE CASCADE,
  notes TEXT,
  energy_level INTEGER,
  mood TEXT,
  distractions TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- AI Proposals Table
CREATE TABLE public.ai_proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  status TEXT NOT NULL,
  prompt TEXT,
  summary TEXT,
  reasoning_summary TEXT,
  confidence TEXT,
  expires_at TIMESTAMPTZ,
  applied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- AI Proposal Items Table
CREATE TABLE public.ai_proposal_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id UUID NOT NULL REFERENCES public.ai_proposals(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL,
  target_id UUID,
  before_data JSONB,
  after_data JSONB,
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Notifications Table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  timeline_item_id UUID REFERENCES public.timeline_items(id) ON DELETE CASCADE,
  type TEXT NOT NULL,
  status TEXT NOT NULL,
  scheduled_for TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  action_taken TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Sync Events Table (for sync telemetry/conflict resolution)
CREATE TABLE public.sync_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  entity_type TEXT NOT NULL,
  entity_id UUID NOT NULL,
  operation TEXT NOT NULL,
  device_id TEXT,
  client_timestamp TIMESTAMPTZ,
  server_timestamp TIMESTAMPTZ NOT NULL DEFAULT now(),
  metadata JSONB
);

-- =========================================================================
-- 3. Indexes for Optimized Performance
-- =========================================================================

-- Timeline item query optimization (Today / Range View)
CREATE INDEX idx_timeline_items_query ON public.timeline_items(user_id, start_at) WHERE deleted_at IS NULL;
CREATE INDEX idx_timeline_items_status ON public.timeline_items(user_id, status) WHERE deleted_at IS NULL;

-- Tasks mapping optimization
CREATE INDEX idx_tasks_timeline_item ON public.tasks(timeline_item_id);

-- Subtasks ordering optimization
CREATE INDEX idx_subtasks_task_order ON public.subtasks(task_id, sort_order) WHERE deleted_at IS NULL;

-- Focus sessions range queries
CREATE INDEX idx_focus_sessions_range ON public.focus_sessions(user_id, started_at) WHERE deleted_at IS NULL;

-- AI proposals status queries
CREATE INDEX idx_ai_proposals_status ON public.ai_proposals(user_id, status) WHERE deleted_at IS NULL;

-- Sync events logs optimization
CREATE INDEX idx_sync_events_timestamp ON public.sync_events(user_id, server_timestamp);

-- =========================================================================
-- 4. Row Level Security (RLS) Policies
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.timeline_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routine_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subtasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attachments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calendar_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.focus_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.focus_journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_proposal_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sync_events ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
CREATE POLICY "Users can select their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = auth_user_id);
CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = auth_user_id);

-- Helper policy for all user-scoped tables
-- This ensures user_id matches the profile id connected to auth.uid()
CREATE POLICY "Users can manage their own preferences" ON public.user_preferences
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own categories" ON public.categories
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own timeline items" ON public.timeline_items
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own tasks" ON public.tasks
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own events" ON public.events
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own routines" ON public.routines
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own routine steps" ON public.routine_steps
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own subtasks" ON public.subtasks
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own locations" ON public.locations
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own reminders" ON public.reminders
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own attachments" ON public.attachments
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own calendar sources" ON public.calendar_sources
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own focus sessions" ON public.focus_sessions
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own focus journal entries" ON public.focus_journal_entries
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own AI proposals" ON public.ai_proposals
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own AI proposal items" ON public.ai_proposal_items
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own notifications" ON public.notifications
  FOR ALL USING (user_id = public.get_my_profile_id());

CREATE POLICY "Users can manage their own sync events" ON public.sync_events
  FOR ALL USING (user_id = public.get_my_profile_id());

-- =========================================================================
-- 5. Realtime Replication Configuration
-- =========================================================================

-- Ensure the supabase_realtime publication exists
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication WHERE pubname = 'supabase_realtime') THEN
    CREATE PUBLICATION supabase_realtime;
  END IF;
END;
$$;

-- Safely add tables to publication if they are not already members
DO $$
BEGIN
  -- Add public.timeline_items
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_rel pr 
    JOIN pg_publication p ON p.oid = pr.prpubid 
    JOIN pg_class c ON c.oid = pr.prrelid 
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE p.pubname = 'supabase_realtime' AND n.nspname = 'public' AND c.relname = 'timeline_items'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.timeline_items;
  END IF;

  -- Add public.focus_sessions
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_rel pr 
    JOIN pg_publication p ON p.oid = pr.prpubid 
    JOIN pg_class c ON c.oid = pr.prrelid 
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE p.pubname = 'supabase_realtime' AND n.nspname = 'public' AND c.relname = 'focus_sessions'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.focus_sessions;
  END IF;

  -- Add public.ai_proposals
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_rel pr 
    JOIN pg_publication p ON p.oid = pr.prpubid 
    JOIN pg_class c ON c.oid = pr.prrelid 
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE p.pubname = 'supabase_realtime' AND n.nspname = 'public' AND c.relname = 'ai_proposals'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.ai_proposals;
  END IF;
END;
$$;

