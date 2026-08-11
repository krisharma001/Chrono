# Motion System

## Purpose

This document defines Chrono's motion system. Motion should make state changes understandable, tactile, and native-feeling. It should not be decoration.

Chrono is a time-based planner. Motion must communicate continuity through time: tasks move, cards lift, calendar views zoom, focus begins, and completed work settles out of the way.

## Motion Thesis

Motion in Chrono should explain what changed.

Every animation should answer one of these questions:

- Where did this object come from?
- Where did it go?
- What is active now?
- What changed in the schedule?
- What can I touch?
- What did Chrono just apply?

If motion does not clarify state or hierarchy, it should be removed.

## Motion Principles

Motion should be:

- Fast.
- Smooth.
- Interruptible.
- Spring-based where appropriate.
- Spatially meaningful.
- Accessible.
- Battery-conscious.

Motion should avoid:

- Long delays.
- Excessive bounce.
- Constant decorative movement.
- Large animations for frequent actions.
- Motion that hides data.

## Standard Durations

Recommended duration ranges:

```text
Micro interaction: 100-180 ms
Button press: 80-140 ms
Sheet entrance: 240-360 ms
Tab transition: 180-300 ms
Card lift: 120-200 ms
Card drop: 220-380 ms
View morph: 300-600 ms
Focus enter: 500-700 ms
```

Exact implementation values should be defined in `23-design-tokens.md`.

## Easing

Prefer native spring motion for physical UI:

- Cards.
- Sheets.
- Drag/drop.
- Focus transition.
- Calendar morphs.

Use simpler easing for:

- Opacity.
- Skeleton loading.
- Small icon transitions.

Avoid linear motion except for continuous timer progress where appropriate.

## Press Motion

Interactive surfaces should respond to touch.

Button press:

- Slight scale down.
- Material darkens or lightens.
- Optional light haptic.

Card press:

- Slight compression.
- Elevated response if draggable.

Press motion must be subtle and fast.

## Task Completion Motion

Completion sequence:

1. Completion control fills or morphs.
2. Success haptic.
3. Card compresses slightly.
4. Card moves to Completed section or fades to completed state.
5. Timeline closes gap with spring.
6. Undo toast appears.

Avoid confetti as default.

## Drag Motion

Drag start:

- Card lifts.
- Scale increases subtly.
- Shadow increases.
- Time grid becomes clearer.
- Nearby items make space where relevant.

During drag:

- Card follows finger directly.
- Destination preview updates.
- Conflict state appears immediately.

Drop:

- Card settles with spring.
- Haptic confirms.
- Undo appears.

Invalid drop:

- Card returns or conflict resolver opens.
- Warning haptic if appropriate.

## Resize Motion

When resizing a task:

- Card edge follows finger.
- Duration label updates live.
- Nearby conflicts appear.
- Drop settles with spring.

Do not animate the resize so slowly that it lags behind touch.

## Current Time Motion

Current time indicator:

- Updates smoothly.
- Pulses subtly if enabled.
- Does not distract.

Reduce Motion should disable pulse and use position updates only.

## Calendar View Motion

Calendar view changes should feel like time zoom.

Day to Week:

- Day content compresses into column.

Week to Month:

- Item detail collapses into day summaries.

Month to Year:

- Month compresses into year grid.

If full shared-element morph is too complex, use a simpler transition that still preserves date context.

## Focus Enter Motion

Starting Focus from a task:

1. Task card expands.
2. Background quiets.
3. Surrounding timeline fades or recedes.
4. Timer appears.
5. Controls settle.

Duration target:

```text
500-700 ms
```

The transition should feel calm, not dramatic.

## Focus Timer Motion

Timer ring:

- Continuous progress.
- Smooth pause/resume.
- Clear completion.

Ambient scenes:

- Extremely subtle movement.
- Disabled by Reduce Motion.
- Battery-conscious.

## AI Proposal Motion

AI proposal appearance:

- Gentle entrance.
- Proposed item changes may highlight in place.
- Applying proposal should animate moved items to new positions where possible.

AI should not use flashy "magic" effects. Trust comes from clarity.

## Sheet Motion

Sheets should feel native.

Behavior:

- Slide up from bottom.
- Follow drag interactively.
- Snap to detents.
- Respect keyboard.
- Dismiss with clear direction.

Unsaved-change confirmation should interrupt dismissal if needed.

## Toast Motion

Toast:

- Slides or fades in.
- Stays briefly.
- Allows action.
- Dismisses quietly.

Toast motion should not cover important controls.

## Loading Motion

Loading should preserve layout.

Skeletons:

- Soft shimmer or static placeholder.
- Respect Reduce Motion.

Avoid full-screen spinners except during unavoidable blocking setup.

## Reduce Motion

When Reduce Motion is enabled:

- Disable parallax.
- Disable decorative background movement.
- Replace large morphs with simple fades.
- Reduce spring travel.
- Disable pulsing where possible.
- Keep state changes clear.

Reduce Motion should not remove feedback entirely.

## Haptics Relationship

Motion and haptics should align.

Examples:

- Drag lift: light haptic.
- Drop: medium haptic.
- Complete: success haptic.
- Conflict: warning haptic.
- Focus start: medium haptic.

Do not fire haptics repeatedly during continuous motion.

## Performance Requirements

Motion must remain smooth:

- 60 fps minimum.
- 120 fps where feasible.
- No jank during drag.
- Timer updates must remain stable.
- Background animations must not drain battery.

## Decision Summary

Chrono motion should:

- Clarify state changes.
- Preserve spatial continuity.
- Feel tactile and native.
- Use restraint.
- Support direct manipulation.
- Respect Reduce Motion.
- Align with haptics.
- Stay performant.

