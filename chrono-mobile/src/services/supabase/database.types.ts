/**
 * Database types.
 * Spec: docs/19-database.md, supabase/migrations/20260816000000_init.sql
 *
 * Hand-maintained mirror of the migration so Postgrest queries are type
 * checked. Keep this in sync whenever a migration changes a column. Only the
 * tables the client touches are modelled; server-only tables are omitted.
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type TableShape<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

type Audited = {
  created_at: string;
  updated_at: string;
};

type ProfileRow = Audited & {
  id: string;
  auth_user_id: string;
  display_name: string | null;
  avatar_url: string | null;
  timezone: string;
  locale: string | null;
  deleted_at: string | null;
};

type UserPreferencesRow = Audited & {
  id: string;
  user_id: string;
  planning_style: string | null;
  wake_time: string | null;
  sleep_time: string | null;
  weekend_wake_time: string | null;
  weekend_sleep_time: string | null;
  theme: string | null;
  timeline_density: string | null;
  ai_enabled: boolean;
  ai_apply_mode: string;
  notifications_enabled: boolean | null;
  quiet_hours: Json | null;
  focus_defaults: Json | null;
  privacy_settings: Json | null;
};

type CategoryRow = Audited & {
  id: string;
  user_id: string;
  name: string;
  icon: string | null;
  color: string | null;
  emoji: string | null;
  default_duration_minutes: number | null;
  ai_scheduling_preference: Json | null;
  sort_order: number | null;
  is_default: boolean;
  deleted_at: string | null;
};

type TimelineItemRow = Audited & {
  id: string;
  user_id: string;
  type: string;
  title: string;
  description: string | null;
  status: string;
  start_at: string | null;
  end_at: string | null;
  duration_minutes: number | null;
  deadline_at: string | null;
  timezone: string | null;
  category_id: string | null;
  priority: string | null;
  source: string;
  source_id: string | null;
  repeat_rule_id: string | null;
  location_id: string | null;
  created_by: string;
  ai_origin_id: string | null;
  completed_at: string | null;
  deleted_at: string | null;
};

type TaskRow = Audited & {
  id: string;
  timeline_item_id: string;
  user_id: string;
  inbox_state: string | null;
  estimate_source: string | null;
  actual_duration_minutes: number | null;
  completion_behavior: string | null;
  notes: string | null;
};

type SubtaskRow = Audited & {
  id: string;
  task_id: string;
  user_id: string;
  title: string;
  status: string;
  sort_order: number;
  completed_at: string | null;
  deleted_at: string | null;
};

type FocusSessionRow = Audited & {
  id: string;
  user_id: string;
  timeline_item_id: string | null;
  task_id: string | null;
  mode: string;
  status: string;
  planned_duration_minutes: number | null;
  actual_duration_minutes: number | null;
  started_at: string | null;
  ended_at: string | null;
  paused_duration_minutes: number | null;
  interruption_count: number | null;
  completed_task: boolean | null;
  metadata: Json | null;
  deleted_at: string | null;
};

type SyncEventRow = {
  id: string;
  user_id: string;
  entity_type: string;
  entity_id: string;
  operation: string;
  device_id: string | null;
  client_timestamp: string | null;
  server_timestamp: string;
  metadata: Json | null;
};

/** Columns with database defaults are optional on insert. */
type Insertable<Row, Required extends keyof Row> = Partial<Row> & Pick<Row, Required>;

export type Database = {
  public: {
    Tables: {
      profiles: TableShape<ProfileRow, Insertable<ProfileRow, 'auth_user_id'>>;
      user_preferences: TableShape<UserPreferencesRow, Insertable<UserPreferencesRow, 'user_id'>>;
      categories: TableShape<CategoryRow, Insertable<CategoryRow, 'user_id' | 'name'>>;
      timeline_items: TableShape<
        TimelineItemRow,
        Insertable<TimelineItemRow, 'user_id' | 'type' | 'title' | 'status'>
      >;
      tasks: TableShape<TaskRow, Insertable<TaskRow, 'timeline_item_id' | 'user_id'>>;
      subtasks: TableShape<
        SubtaskRow,
        Insertable<SubtaskRow, 'task_id' | 'user_id' | 'title' | 'status' | 'sort_order'>
      >;
      focus_sessions: TableShape<
        FocusSessionRow,
        Insertable<FocusSessionRow, 'user_id' | 'mode' | 'status'>
      >;
      sync_events: TableShape<
        SyncEventRow,
        Insertable<SyncEventRow, 'user_id' | 'entity_type' | 'entity_id' | 'operation'>
      >;
    };
    Views: Record<string, never>;
    Functions: {
      get_my_profile_id: {
        Args: Record<string, never>;
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
