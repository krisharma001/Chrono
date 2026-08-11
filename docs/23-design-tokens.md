# Design Tokens

## Purpose

This document defines Chrono's design token direction. Tokens create consistency across color, typography, spacing, radius, shadow, material, motion, and z-index.

This is documentation only. Exact implementation may use TypeScript constants, NativeWind theme values, design-token JSON, or another system chosen later.

## Token Thesis

Chrono must not hardcode visual decisions inside screens.

Tokens should make the product:

- Consistent.
- Accessible.
- Themeable.
- Easier to implement.
- Easier to revise.

## Token Categories

Chrono should define tokens for:

- Color.
- Typography.
- Spacing.
- Radius.
- Shadow.
- Blur and material.
- Motion.
- Haptics labels.
- Z-index/elevation.
- Icon size.

## Color Tokens

Color tokens should be semantic.

Core groups:

```text
background
surface
text
border
accent
category
priority
status
ai
calendarSource
```

Do not use raw colors directly in components.

## Background Tokens

Examples:

```text
color.background.primary
color.background.secondary
color.background.elevated
color.background.focus
```

Light and dark values must be defined separately.

## Surface Tokens

Examples:

```text
color.surface.glass
color.surface.glassStrong
color.surface.solid
color.surface.elevated
color.surface.warning
color.surface.destructive
```

Reduce Transparency alternatives must exist.

## Text Tokens

Examples:

```text
color.text.primary
color.text.secondary
color.text.tertiary
color.text.disabled
color.text.inverse
color.text.destructive
```

All text tokens must meet contrast requirements against intended surfaces.

## Accent Tokens

Core accent roles:

```text
color.accent.primary
color.accent.success
color.accent.warning
color.accent.danger
color.accent.ai
```

Accent colors should be used sparingly.

## Category Tokens

Categories need default colors but users may customize them.

Default category roles:

- Work.
- Study.
- Health.
- Fitness.
- Personal.
- Meetings.
- Travel.
- Finance.
- Shopping.
- Reading.
- Entertainment.

Category colors should appear mainly as accents, not full-card fills.

## Priority Tokens

Priority:

```text
priority.low
priority.medium
priority.high
priority.critical
```

Each priority should include:

- Color.
- Icon or marker.
- Text label.

Priority must not rely only on color.

## Status Tokens

Statuses:

- Active.
- Completed.
- Overdue.
- Conflict.
- Pending sync.
- Offline.
- Read-only.
- AI suggested.

Each status should include semantic color and non-color treatment guidance.

## Typography Tokens

Typography roles:

```text
type.display
type.title
type.heading
type.body
type.metadata
type.caption
type.timer
type.button
```

Time and timer styles should use tabular numbers.

Typography must support Dynamic Type.

Avoid negative letter spacing as a default token unless specifically validated for display text. App interfaces should prioritize legibility.

## Spacing Tokens

Base spacing scale:

```text
4
8
12
16
20
24
28
32
40
48
64
80
96
```

Components should use named tokens derived from this scale:

```text
space.xs
space.sm
space.md
space.lg
space.xl
```

Avoid arbitrary spacing.

## Radius Tokens

Radius roles:

```text
radius.sm
radius.md
radius.lg
radius.card
radius.sheet
radius.full
```

Chrono uses rounded forms, but controls should not become cartoonish.

## Shadow And Elevation Tokens

Elevation roles:

```text
elevation.none
elevation.low
elevation.medium
elevation.high
elevation.floating
```

Dark mode shadows should be handled carefully and may rely more on borders and luminance.

## Blur And Material Tokens

Material roles:

```text
material.glass.light
material.glass.dark
material.glass.strong
material.solid.light
material.solid.dark
```

Each material should define:

- Background.
- Blur.
- Border.
- Shadow.
- Reduce Transparency fallback.

## Motion Tokens

Motion roles:

```text
motion.duration.micro
motion.duration.short
motion.duration.medium
motion.duration.long
motion.spring.default
motion.spring.drag
motion.spring.sheet
motion.easing.standard
```

Motion tokens must include Reduce Motion alternatives.

## Z-Index And Elevation Order

Layer order:

```text
background
content
timelineOverlay
floatingNavigation
floatingActionButton
sheet
toast
modal
systemOverlay
```

Avoid arbitrary z-index values.

## Icon Tokens

Icon sizes:

```text
icon.xs
icon.sm
icon.md
icon.lg
icon.xl
```

Common values may map to:

```text
16
18
20
24
28
```

Icon stroke should be consistent.

## Token Governance

Rules:

- Components must use tokens.
- New raw colors require token addition.
- New spacing values require justification.
- Accessibility overrides must be tokenized.
- Light and dark values must be maintained together.
- Reduce Transparency fallbacks must be defined for glass materials.

## Decision Summary

Chrono tokens should:

- Be semantic.
- Support light and dark mode.
- Support accessibility overrides.
- Avoid hardcoded visual values.
- Cover color, type, spacing, radius, shadow, material, motion, elevation, and icons.
- Preserve consistency across future implementation repositories.

