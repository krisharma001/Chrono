# Design System

## Purpose

This document defines Chrono's design system at the product level. It establishes the visual language, interface materials, typography direction, color behavior, layout logic, component philosophy, interaction tone, and accessibility requirements that all future screen specifications must follow.

This is not the exhaustive token reference. Detailed numeric tokens, naming conventions, semantic color maps, spacing scales, type scales, shadows, radii, and implementation-ready values will be specified in `23-design-tokens.md`.

This document answers a different question:

> What should Chrono feel like, and what design rules keep that feeling consistent across the entire product?

Chrono's design system should support an app that is calm, time-centered, native, tactile, intelligent, and comfortable enough to use many times per day.

## Design System Thesis

Chrono should feel like a native iOS planner built from time, glass, quiet structure, and precise motion.

The interface should not feel like a dashboard. It should feel like a living surface for the user's day. Cards, timelines, sheets, controls, and suggestions should appear as layers above a calm background, with depth and motion used to explain hierarchy.

The design system should help the user understand:

- What is happening now.
- What is coming next.
- What is flexible.
- What is fixed.
- What needs attention.
- What can wait.
- What the AI is suggesting.
- What changed after an action.

Chrono should look premium, but premium should come from restraint and clarity rather than decoration.

## Design Personality

Chrono's design personality is:

- Calm.
- Focused.
- Tactile.
- Precise.
- Warm.
- Native.
- Light on ornament.
- Deep when needed.

The app should not feel:

- Loud.
- Gamified.
- Corporate.
- Artificially futuristic.
- Overly playful.
- Dense.
- Chatbot-first.
- Like a web dashboard inside a phone.

## Visual Inspirations

Chrono is inspired by several products and systems, but it should not copy any one of them directly.

### Structured.app

Structured contributes the central insight that daily planning works well as a visual timeline. Chrono should preserve the sense that the day is a sequence of time blocks, while improving calendar integration, AI scheduling, focus behavior, analytics, and platform depth.

### Things 3

Things 3 contributes calm task management, typographic clarity, and the feeling that interaction details have been carefully considered. Chrono should borrow its discipline, not its exact layout.

### Apple Calendar And Apple Reminders

Apple's productivity apps contribute native expectations: clear lists, readable time structure, reliable platform behavior, and integration with system services.

### Craft And Notion

Craft and Notion contribute a sense of flexible, polished information surfaces. Chrono may borrow their clarity and document-like calm, but should avoid becoming a note-taking workspace.

### Linear

Linear contributes speed, precision, restrained density, and the feeling that every interaction has a purpose. Chrono should use this spirit for power-user flows and keyboard/iPad behavior.

### iOS Human Interface Direction

Chrono should align with modern iOS expectations: safe areas, native gestures, accessible controls, system permission patterns, haptics, motion preferences, Live Activities, widgets, Dynamic Island, and Apple Watch continuity.

## Core Visual Model

Chrono uses a layered visual model:

```text
Ambient Background
  ↓
Primary Content Surface
  ↓
Timeline And Calendar Structure
  ↓
Floating Cards
  ↓
Controls And Navigation
  ↓
Sheets, Menus, AI Previews
  ↓
System-Level Overlays
```

Each layer has a job.

The background creates calm and orientation. It should never compete with content.

The content surface holds the user's schedule.

Timeline and calendar structure make time visible.

Cards represent scheduled or actionable objects.

Controls allow manipulation.

Sheets and previews support deeper decisions.

Overlays interrupt only when necessary.

## Materials

Chrono's primary interface material is a restrained glass system. Glass should communicate layered depth, not reduce legibility.

### Glass Principles

Glass is appropriate for:

- Floating navigation.
- Floating action controls.
- Timeline cards.
- Summary cards.
- Calendar selection controls.
- Sheets.
- Context menus.
- AI suggestion previews.
- Focus mode controls.

Glass is not appropriate when:

- Text contrast becomes weak.
- The background is visually complex.
- A long reading surface needs stability.
- A destructive confirmation requires maximum clarity.
- Reduce Transparency is enabled.

### Light Mode Glass

In light mode, glass should feel airy and soft. It should create separation without heavy borders. The background behind glass should be quiet enough that the glass surface remains readable.

Light mode glass should generally use:

- Translucent white or near-white fill.
- Soft blur.
- Subtle saturation.
- Fine border highlight.
- Gentle shadow.
- Slight background lift on active or selected states.

### Dark Mode Glass

In dark mode, glass should feel like layered smoked material. It should avoid muddy gray surfaces and maintain clear text contrast.

Dark mode glass should generally use:

- Translucent near-black or charcoal fill.
- Controlled blur.
- Lower border brightness.
- Softer shadows.
- Slight luminance lift for active items.

### Reduce Transparency Material

When Reduce Transparency is enabled, glass must be replaced with solid materials. These replacements should preserve hierarchy:

- Floating navigation becomes a solid elevated surface.
- Cards become solid panels with border and shadow.
- Sheets become solid modal surfaces.
- Background blur is removed.

The app should not become less usable because a user disables transparency.

## Color System Direction

Chrono's color system should be semantic, restrained, and accessible.

Color should communicate:

- Category.
- Priority.
- State.
- Conflict.
- Completion.
- AI origin.
- Focus mode.
- Calendar source.

Color should not dominate the interface.

### Neutral Foundation

Chrono should rely on a neutral foundation:

- Light backgrounds for ordinary planning.
- Dark backgrounds for dark mode and focus scenes.
- High-contrast primary text.
- Muted secondary text.
- Subtle borders.
- Soft separators.

The neutral system must support long daily use. It should not be visually fatiguing.

### Accent Colors

Accent colors should be used as signals:

- Blue for primary action, current time, selected states, and trusted AI assistance where appropriate.
- Green for completion, healthy progress, and successful actions.
- Amber or orange for warnings, conflicts, and overloaded schedule regions.
- Red for destructive actions, critical urgency, and serious overdue states.
- Purple or indigo for AI identity only when it does not overpower the schedule.

The detailed palette will be defined later. Screens should not invent arbitrary accent colors.

### Category Colors

Category colors should primarily appear as:

- Thin side accents.
- Dots.
- Small icons.
- Ring segments.
- Calendar source indicators.
- Chips.
- Subtle tinting where needed.

Avoid full-card saturated category backgrounds for ordinary tasks. A day with many categories should still feel calm.

### Priority Colors

Priority should not be communicated by color alone.

Priority may use:

- Text labels.
- Icon weight.
- Border treatment.
- Position within suggestions.
- Color accent.

Critical priority can use stronger red treatment, but only when the task is time-sensitive or overdue. A critical task scheduled for next week should not visually scream on today's timeline.

### AI Color Treatment

AI should have a recognizable visual identity, but it should not turn the app into an AI-branded interface.

AI suggestions may use:

- Soft blue, violet, or iridescent accent.
- Small AI glyph.
- Subtle glow.
- Distinct card header.
- "Suggested" label.

AI-created schedule changes must remain visually inspectable. The user should be able to tell what is proposed before accepting it.

## Typography Direction

Chrono should use typography to create calm hierarchy.

Text should be readable first, elegant second.

### Font Direction

The future implementation should use a native-feeling iOS typography stack. SF Pro should be preferred where available. If a cross-platform fallback is required, it should be visually compatible and carefully tested.

Typography should support:

- Large, calm headings.
- Compact labels.
- Readable card titles.
- Tabular numbers for time.
- Clear date and duration text.
- Dynamic Type.

### Typographic Personality

Chrono's type should feel precise and quiet.

Avoid:

- Overly expressive display styles.
- Excessive letter spacing.
- Tiny low-contrast labels.
- All-caps labels for ordinary content.
- Marketing-style hero typography inside app screens.

Use:

- Strong primary titles.
- Medium-weight card titles.
- Muted metadata.
- Tabular time values.
- Consistent line height.
- Truncation rules for constrained areas.

### Time Typography

Time values are core interface data.

All time values should be easy to scan:

- Current time.
- Start and end time.
- Duration.
- Remaining time.
- Countdown.
- Focus timer.
- Calendar hour labels.

Numbers should use tabular figures wherever possible so timers and time labels do not visually jump.

## Layout System Direction

Chrono's layout should be structured around safe areas, thumb reach, timeline readability, and layered controls.

### Safe Areas

All primary screens must respect device safe areas. This includes:

- Status bar.
- Dynamic Island.
- Home indicator.
- Rounded display corners.
- Bottom navigation.
- Keyboard.
- Sheets.
- Landscape and iPad layouts where supported.

No content should sit behind the Dynamic Island or home indicator unless intentionally designed as a background layer.

### Screen Structure

Most primary screens should follow this general pattern:

```text
Safe Area
  ↓
Floating Header
  ↓
Primary Screen Content
  ↓
Floating Bottom Navigation
```

Not every screen must use the same header, but the app should feel consistent across tabs.

### Thumb Reach

Frequent actions should be reachable on iPhone:

- Floating action button.
- Bottom navigation.
- Task completion.
- Quick add.
- Primary sheet actions.
- Focus controls.

Important but less frequent controls can live higher:

- Search.
- Filter.
- Profile.
- Calendar source settings.
- Overflow menus.

### Content Density

Chrono should support information density without looking crowded.

The design should use:

- Progressive disclosure.
- Collapsed completed sections.
- Compact metadata.
- Timeline zoom levels.
- Filters.
- Scroll-based header compression.
- Clear grouping.

Do not solve density by making everything smaller. Solve density through hierarchy and interaction.

## Iconography

Chrono should use simple line icons aligned with iOS and modern productivity tools.

Icons should be:

- Familiar.
- Lightweight.
- Consistent in stroke.
- Clear at small sizes.
- Paired with labels when meaning may be ambiguous.

Icons are appropriate for:

- Navigation.
- Categories.
- Quick actions.
- Settings rows.
- Task metadata.
- AI suggestions.
- Priority indicators.
- Focus controls.

Avoid using icons as decoration. Every icon should clarify an action, type, category, or state.

Category icons may be more expressive, but they should remain visually compatible with the rest of the app.

## Component Philosophy

Chrono's component system should be reusable but not generic to the point of losing product meaning.

Components should reflect product concepts:

- Timeline Item Card.
- Task Card.
- Event Card.
- Free Time Block.
- Current Time Indicator.
- AI Suggestion Card.
- Focus Timer.
- Calendar Day Tile.
- Category Chip.
- Priority Control.
- Quick Add Bar.
- Task Editor Sheet.

Generic primitives are still needed:

- Button.
- Icon Button.
- Card.
- Sheet.
- Menu.
- Segmented Control.
- Toggle.
- Text Field.
- Slider.
- Picker.
- Toast.

But product-specific components should compose primitives so behavior remains consistent.

### Reuse Rule

If two surfaces display the same concept, they should share component behavior unless the context requires a documented exception.

For example, a task card in Today and a task card in Calendar may have different dimensions, but completion state, category accent, conflict treatment, accessibility labels, and edit behavior should remain consistent.

### State Rule

Every component must define relevant states:

- Default.
- Hover where applicable.
- Pressed.
- Focused.
- Selected.
- Disabled.
- Loading.
- Error.
- Active.
- Completed.
- Offline or pending sync where applicable.

For mobile-only surfaces, hover may not apply, but iPad pointer states should still be considered where relevant.

## Timeline Design Language

The timeline is Chrono's signature interface.

It should feel like a calm map of the day. The user should be able to read time vertically, identify the current moment, understand task duration, and see free space.

### Timeline Anatomy

The timeline should include:

- Hour labels.
- Time grid or subtle intervals.
- Current time indicator.
- Scheduled item cards.
- Free time regions.
- Overdue region where needed.
- Completed section.
- AI suggestions.
- Drag target previews.

### Timeline Card Behavior

Cards should feel physical. When touched, they respond. When dragged, they lift. When completed, they compress and move. When active, they subtly glow or gain a progress affordance.

Cards should never feel like static list rows pretending to be time blocks.

### Free Time Treatment

Free time should be visible but quiet.

It may show:

```text
45 min free
```

Or:

```text
Good window for reading
```

AI suggestions inside free time should be optional, dismissible, and restrained.

## Calendar Design Language

Calendar should feel like zooming through time.

Agenda, day, three-day, week, month, and year are views of the same data. The design should use continuity between them.

### Calendar View Transition Rule

Changing calendar views should not feel like navigating to a different product. It should feel like the schedule is changing scale.

Task cards and event blocks should morph where possible:

- Position changes.
- Size changes.
- Label density changes.
- Details appear or collapse.

Abrupt replacement should be avoided unless performance or accessibility settings require a simpler transition.

### Calendar Density Rule

Calendar views should adapt detail to available space.

Day view can show title, duration, category, progress, and controls.

Week view may show title and category.

Month view may show dots, rings, overload badges, or a small count.

Year view should show patterns, not individual task detail.

## Focus Design Language

Focus mode should feel quieter than the rest of the app.

Entering Focus should reduce interface complexity:

- Navigation disappears or recedes.
- Background becomes calmer.
- The selected task gains prominence.
- Timer becomes central.
- Secondary controls remain available but subdued.

Focus mode may use more expressive backgrounds than planning screens, but movement must remain subtle. The goal is immersion, not spectacle.

### Focus Scene Rule

Focus scenes should support different moods:

- Minimal White.
- Dark Glass.
- Morning Sky.
- Ocean.
- Forest.
- Aurora.
- Midnight.
- Paper.

Scenes should not reduce timer legibility or task clarity. If a scene interferes with focus, it fails.

## Insights Design Language

Insights should feel reflective and useful, not judgmental.

Charts should answer questions. They should not exist only to make the app look analytical.

Good chart purposes:

- Where did time go?
- When did focus happen?
- Which categories dominated the week?
- Which tasks slipped repeatedly?
- How accurate were duration estimates?
- Which routines were consistent?

Chart design should be:

- Clear.
- Sparse.
- Annotated where useful.
- Accessible without relying only on color.
- Linked to actionable planning suggestions.

AI insights should be phrased as observations and options, not verdicts.

## Settings Design Language

Settings should feel organized and predictable.

Settings is not a place for visual experimentation. It should prioritize clarity, searchability, and confidence.

Groups should map to user intent:

- Account.
- Appearance.
- Calendars.
- Notifications.
- AI.
- Focus.
- Widgets and Live Activities.
- Privacy.
- Data.
- Subscription.
- Advanced.

Rows should use consistent icon, title, description, current value, and navigation affordance patterns.

Destructive settings should be visually separated and confirmed.

## Motion System Direction

Motion in Chrono should explain state change.

Use motion to show:

- A card was lifted.
- A task changed time.
- A view changed scale.
- A sheet was opened.
- A task was completed.
- AI generated a proposal.
- A conflict appeared.
- Focus mode began.

Do not use motion only to decorate.

### Motion Personality

Motion should be:

- Spring-based.
- Responsive.
- Interruptible.
- Smooth.
- Subtle.
- Respectful of Reduce Motion.

Chrono should avoid:

- Long delays.
- Linear robotic motion.
- Excessive bounce.
- Constant background animation on planning screens.
- Motion that obscures data.

The detailed motion system will be defined in `22-motion-system.md`.

## Haptics Direction

Haptics should make Chrono feel tactile.

Use haptics for:

- Button press where meaningful.
- Task created.
- Task completed.
- Drag start.
- Drag release.
- Conflict warning.
- Focus start.
- Focus pause.
- Focus complete.
- Undo.

Do not use haptics for every tiny state change. Haptics should remain informative.

## Sound Direction

Chrono should be mostly silent by default.

Sound is appropriate for:

- Optional focus ambient audio.
- Optional timer completion.
- Optional break transition.
- Accessibility or user-enabled alerts.

The app should not use sound for routine task creation, completion, or navigation unless explicitly enabled.

## AI Interface Design

AI should be integrated into the planning experience, not placed in a separate chatbot corner as the main product.

AI surfaces include:

- Today summary card.
- Quick Add parser.
- Scheduling suggestion cards.
- Conflict resolution previews.
- Task editor assistant panel.
- Focus coach chips.
- Insight observations.
- Weekly review.
- On-demand AI planning sheet.

### AI Surface Rules

AI suggestions should be visually distinct but calm.

AI should show confidence through specificity, not bravado.

AI should provide previews for meaningful changes.

AI should offer clear actions:

- Apply.
- Edit.
- Dismiss.
- Explain.
- Undo.

AI should never hide the user's original data.

## Accessibility Requirements

The design system must support accessibility from the foundation.

### Color And Contrast

All text must meet appropriate contrast requirements against its actual rendered background, including glass surfaces.

Color must not be the only signal for:

- Priority.
- Conflict.
- Completion.
- Calendar source.
- AI-generated state.
- Overdue status.

### Dynamic Type

Layouts must adapt to larger text sizes. This is especially important for:

- Task cards.
- Timeline hour labels.
- Calendar cells.
- Bottom navigation.
- Sheets.
- Settings rows.
- Timer displays.

When space is constrained, the design should prioritize core information:

1. Title or action.
2. Time.
3. Status.
4. Secondary metadata.

### VoiceOver

Every product-specific component must define meaningful VoiceOver behavior.

Task card example:

```text
Task. Finance reading. Today, 10:30 AM to 11:30 AM. Medium priority. Starts in 15 minutes. Double tap to edit. Swipe up or down for actions.
```

Calendar day tile example:

```text
Tuesday, August 4. Six scheduled items. Two completed. One conflict.
```

### Motion And Transparency

Reduce Motion and Reduce Transparency must be supported.

Glass surfaces need solid alternatives. Shared-element transitions need simpler alternatives. Animated backgrounds need static alternatives.

## Responsive Behavior

Chrono is iPhone-first, but the design system should anticipate:

- Small iPhones.
- Large iPhones.
- iPad portrait.
- iPad landscape.
- Apple Watch companion surfaces.
- Widgets.
- Live Activities.
- Dynamic Island.

The core product should not depend on a single viewport size.

### iPhone

iPhone should be the primary design target. Thumb reach, safe areas, bottom navigation, sheets, and vertical timeline behavior should be optimized here.

### iPad

iPad should use additional space thoughtfully. It may introduce split views, sidebars, wider calendar views, keyboard shortcuts, pointer states, and multi-column insights.

iPad should not simply stretch iPhone layouts.

### Apple Watch

Apple Watch surfaces should be glanceable and action-oriented:

- Current task.
- Start focus.
- Pause focus.
- Complete task.
- Remaining time.
- Next task.

Apple Watch is not a full planning environment.

## Empty State Design

Empty states should be useful, quiet, and action-oriented.

Today empty state:

```text
Nothing planned today.
```

Primary action:

```text
Plan My Day
```

Secondary action:

```text
Add Task
```

Inbox empty state:

```text
No unscheduled tasks.
```

Calendar empty state for a filtered view:

```text
No items match these filters.
```

Focus empty state:

```text
Choose a task to begin focusing.
```

Empty states should avoid generic illustrations unless the illustration carries product meaning. A calm visual treatment is enough.

## Loading And Skeleton Design

Loading states should preserve structure.

For Today:

- Header loads immediately where possible.
- Timeline skeleton preserves hour rows.
- Task cards appear as soft blocks.
- AI summary can show a smaller loading state independently.

For Calendar:

- Calendar structure appears before remote events finish syncing.
- Source sync state is visible when relevant.

For Insights:

- Charts may skeletonize by card.
- Textual insights should load separately from core metrics.

Avoid full-screen spinners except for rare blocking transitions.

## Error Design

Errors should be specific and recoverable.

Examples:

```text
Calendar sync failed.
```

Action:

```text
Try Again
```

Example:

```text
AI planning is unavailable right now.
```

Action:

```text
Plan Manually
```

Example:

```text
This task was changed on another device.
```

Action:

```text
Review Changes
```

Do not show raw technical errors to users.

## Offline Design

Chrono should remain useful offline.

Offline state should be communicated without panic. The user should know:

- What still works.
- What is waiting to sync.
- Whether calendar data may be stale.
- Whether AI features are unavailable.

Offline banners should be subtle unless data integrity is at risk.

Pending sync indicators should be visible at item level when relevant, but not noisy.

## Permission Design

Permissions should be asked contextually.

Before triggering a system permission prompt, Chrono should explain:

- What permission is needed.
- Why it helps.
- What happens if the user declines.

Calendar permission example:

```text
Connect your calendar so Chrono can plan around existing events.
```

Notification permission example:

```text
Enable reminders for upcoming tasks, focus sessions, and daily planning.
```

Location permission example:

```text
Use location to estimate travel time and support arrival reminders.
```

If denied, the feature should degrade gracefully.

## Destructive Action Design

Destructive actions must be clear, confirmed where appropriate, and reversible where feasible.

Destructive actions include:

- Delete task.
- Delete recurring series.
- Remove calendar integration.
- Clear history.
- Delete account.
- Discard AI schedule proposal.

Task deletion may use swipe plus undo. Account deletion requires explicit confirmation.

Recurring deletion must distinguish:

- This occurrence.
- This and future occurrences.
- Entire series.

## Design System Governance

Future documents should not invent visual patterns casually.

If a new pattern is needed, it must be justified by a product need and added back into the appropriate design system or component document.

The hierarchy for design decisions is:

1. `01-product-vision.md`
2. `02-design-principles.md`
3. `03-design-system.md`
4. Screen-specific documents.
5. Component and token documents.

If a screen-specific document requires an exception, the exception should be explicit.

## Design Review Checklist

Use this checklist when reviewing a Chrono interface:

- Does the design make time easier to understand?
- Does it preserve calm?
- Does it feel native to iOS?
- Are primary actions reachable?
- Is the visual hierarchy clear?
- Are category and priority colors restrained?
- Is AI visually distinct but not dominant?
- Are loading, empty, error, offline, and permission states designed?
- Does the screen support Dynamic Type?
- Does it support Reduce Motion and Reduce Transparency?
- Are gestures paired with accessible alternatives?
- Are destructive actions clear and recoverable where possible?
- Does the design avoid unnecessary decoration?
- Does it fit the shared schedule model?

## Decision Summary

Chrono's design system is based on:

- A layered glass interface.
- Neutral foundations with restrained semantic color.
- Time-first hierarchy.
- Native iOS interaction patterns.
- Calm typography.
- Product-specific reusable components.
- Direct manipulation.
- Explainable AI surfaces.
- Motion that clarifies state changes.
- Haptics that reinforce tactile actions.
- Accessibility from the foundation.
- Responsive behavior beyond one iPhone size.
- Designed empty, loading, error, offline, permission, and destructive states.

The detailed design token reference, motion specifications, and component library will be documented later. Until then, this document defines the governing design language for Chrono.

