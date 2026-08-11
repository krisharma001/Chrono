# Component Library

## Purpose

This document defines Chrono's product component library. It specifies the reusable interface components future implementation should build and reuse across Today, Calendar, Focus, Insights, Settings, widgets, and supporting flows.

This is documentation only. It does not define React Native code.

The component library should prevent duplicated UI, preserve interaction consistency, and make Chrono feel like one coherent product.

## Component Thesis

Chrono components should represent product concepts, not only generic UI primitives.

The app needs primitives such as buttons, sheets, inputs, and toggles. But Chrono's quality depends on product components such as Timeline Item Card, Free Time Block, Current Time Indicator, AI Proposal Preview, Focus Timer, and Calendar Day Tile.

If two surfaces show the same product concept, they should share the same behavior unless a documented exception exists.

## Component Layers

Component hierarchy:

```text
Foundations
  Tokens
  Typography
  Icons
  Materials
  Motion

Primitives
  Button
  IconButton
  TextField
  Toggle
  SegmentedControl
  Chip
  Card
  Sheet
  Menu
  Toast

Product Components
  TimelineItemCard
  TaskCard
  EventCard
  FreeTimeBlock
  CurrentTimeIndicator
  AIProposalCard
  FocusTimer
  CalendarDayTile
  SettingsRow

Compositions
  TodayTimeline
  TaskEditorSheet
  CalendarView
  FocusSessionView
  InsightsSection
  SettingsGroup
```

## Foundation Components

### Material

Material defines surface appearance.

Variants:

- Background.
- Glass.
- Elevated.
- Solid.
- Warning.
- Destructive.

Requirements:

- Supports light mode.
- Supports dark mode.
- Supports Reduce Transparency.
- Maintains contrast.

### Text

Text component should standardize:

- Display.
- Title.
- Heading.
- Body.
- Metadata.
- Caption.
- Timer.
- Monospace or tabular number style where needed.

Text must support Dynamic Type.

### Icon

Icon component should standardize:

- Size.
- Stroke.
- Color.
- Accessibility label behavior.

Icons should not be used without labels when meaning is ambiguous.

## Primitive Components

### Button

Variants:

- Primary.
- Secondary.
- Tertiary.
- Destructive.
- Glass.
- Quiet.

States:

- Default.
- Pressed.
- Disabled.
- Loading.
- Focused.

Requirements:

- Minimum 44 by 44 point touch target.
- Clear VoiceOver label.
- Haptic support where appropriate.

### IconButton

Used for:

- Search.
- Close.
- More.
- Pause.
- Resume.
- Complete.
- Add.

IconButton must include accessibility label even when visually icon-only.

### TextField

Used for:

- Quick Add.
- Task title.
- Notes.
- Search.

Requirements:

- Clear placeholder.
- Error state.
- Disabled state.
- Focus state.
- Keyboard handling.
- Dynamic Type.

### Toggle

Used for binary settings.

Requirements:

- Clear label.
- Optional description.
- Immediate state feedback.
- VoiceOver announces current value.

### SegmentedControl

Used for:

- Calendar view selector.
- Insights period selector.
- Priority picker where appropriate.

Requirements:

- Supports compact layouts.
- Clear selected state.
- Keyboard and VoiceOver support.

### Chip

Used for:

- Category.
- Priority.
- Filter.
- Date/time quick choices.
- AI suggestion action.

Variants:

- Neutral.
- Selected.
- Category.
- Warning.
- AI.

### Sheet

Used for:

- Task Editor.
- Event Editor.
- AI Proposal.
- Conflict Resolver.
- Settings detail.

Requirements:

- Compact and expanded states.
- Safe area aware.
- Keyboard aware.
- Accessible close action.
- Unsaved change protection where needed.

### Toast

Used for:

- Task added.
- Task completed.
- Undo.
- Sync status.
- Error recovery.

Toast should be brief, action-oriented, and not block interaction.

## Product Components

### AppShell

Owns global layout:

- Safe area.
- Background.
- Primary navigation.
- Floating action button region.
- Modal host.
- Toast host.

AppShell should not contain screen-specific logic.

### BottomNavigation

Tabs:

- Today.
- Calendar.
- Focus.
- Insights.
- Settings.

Requirements:

- Floating material.
- Selected state.
- Labels.
- Icons.
- Safe area handling.
- Dynamic Type resilience.

### FloatingActionButton

Primary creation entry point.

States:

- Default.
- Expanded.
- Contextual.
- Disabled during blocking states.

Actions:

- Task.
- Event.
- Routine.
- Reminder.
- Focus.
- Note where supported.

### Timeline

Composes:

- Hour labels.
- Current time indicator.
- Timeline item cards.
- Free time blocks.
- Drag/drop layer.
- Completed section.

Timeline must support virtualization or equivalent performance strategy later.

### TimelineItemCard

Base card for scheduled items.

Shared behavior:

- Tap to open.
- Long press to drag where editable.
- Accessibility label.
- Category/source accent.
- Sync state.
- Conflict state.

Variants:

- Task.
- Event.
- Routine.
- Reminder.
- Break.
- Focus session.

### TaskCard

Task-specific timeline card.

Content:

- Title.
- Time/duration.
- Completion control.
- Category accent.
- Priority marker.
- Optional focus action.
- Optional subtask count.

States:

- Scheduled.
- Active.
- Completed.
- Overdue.
- AI suggested.
- Pending sync.
- Conflict.

### EventCard

Event-specific card.

Content:

- Title.
- Time.
- Calendar source.
- Location.
- Read-only marker.

Events should not show task completion controls unless explicitly converted to actionable items.

### FreeTimeBlock

Represents available time.

Content:

- Duration.
- Optional suggestion.

Actions:

- Add task.
- Start focus.
- Ask AI.
- Protect as break.

### CurrentTimeIndicator

Shows current time in Today and Day View.

Requirements:

- Smooth position update.
- Accessible label.
- Reduced Motion support.
- Jump-to-now integration.

### CompletedSection

Collapsed area for completed tasks.

Content:

- Count.
- Expand/collapse.
- Completed task rows.

### QuickAdd

Natural language task entry.

States:

- Empty.
- Typing.
- Parsing.
- Ambiguous.
- Parsed preview.
- Error.
- Offline fallback.

### TaskEditorSheet

Full task create/edit sheet.

Sections:

- Title.
- Description/notes.
- Date/time.
- Duration.
- Category.
- Priority.
- Repeat.
- Subtasks.
- Attachments.
- Location.
- Reminders.
- AI assistant.
- Delete.

### AIProposalCard

Preview of AI-generated changes.

Content:

- Summary.
- Proposed changes.
- Items moved/created/left unscheduled.
- Reasoning summary.
- Confidence where useful.

Actions:

- Apply.
- Edit.
- Dismiss.
- Explain.

### ConflictResolver

Explains and resolves schedule conflicts.

Content:

- Conflict cause.
- Affected items.
- Proposed options.

Actions:

- Move.
- Shorten.
- Split.
- Ignore.

### CalendarView

Parent component for Calendar scales.

Variants:

- Agenda.
- Day.
- Three-Day.
- Week.
- Month.
- Year.

Should share source filters, date context, selection, and item interactions.

### CalendarDayTile

Month and Year day/month representation.

Content:

- Date.
- Today marker.
- Completion summary.
- Busy indicator.
- Conflict marker.

### FocusTimer

Timer visual for Focus.

Content:

- Time.
- Progress.
- Mode.
- State.

States:

- Ready.
- Running.
- Paused.
- Break.
- Complete.

### FocusControls

Controls:

- Start.
- Pause.
- Resume.
- End.
- Add time.
- Complete task.

### InsightsCard

Reusable insight container.

Content:

- Title.
- Value.
- Description.
- Chart or summary.
- Action where useful.

Must include accessible text summary.

### SettingsRow

Reusable row for Settings.

Content:

- Icon.
- Title.
- Description.
- Value.
- Toggle or navigation indicator.

## Component State Requirements

Every component must define relevant states:

- Default.
- Pressed.
- Focused.
- Disabled.
- Loading.
- Empty.
- Error.
- Offline.
- Pending sync.
- Selected.
- Active.

Product components must additionally define:

- AI suggested.
- Conflict.
- Read-only.
- Overdue.
- Completed.

## Accessibility Requirements

All components must support:

- VoiceOver labels.
- Dynamic Type.
- Minimum touch targets.
- Reduce Motion.
- Reduce Transparency.
- High Contrast.
- Non-color state cues.

Components must not require gestures as the only way to act.

## Reuse Rules

Rules:

- Do not duplicate card behavior across Today and Calendar.
- Do not create separate task editors for different entry points.
- Do not create one-off buttons when primitive variants can handle the case.
- Do not hardcode colors, spacing, radii, or typography outside tokens.
- Do not create product-specific behavior inside generic primitives.

## Decision Summary

Chrono's component library should:

- Combine strong primitives with product-specific components.
- Preserve consistent task, event, timeline, AI, focus, insights, and settings behavior.
- Support accessibility and state richness.
- Avoid duplicated UI and business behavior.
- Serve as the implementation bridge between specification and future app code.

