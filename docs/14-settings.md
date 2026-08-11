# Settings

## Purpose

Settings is Chrono's control center for durable preferences, account management, integrations, privacy, notifications, AI behavior, appearance, focus preferences, widgets, Live Activities, subscription, data export, and advanced configuration.

Settings should be predictable, searchable, calm, and trustworthy. It is not a place for visual experimentation. It is where users go when they want Chrono to behave differently or when they need confidence about data, permissions, and account control.

## Settings Thesis

Settings should be organized by user intent, not implementation structure.

The user should not need to know whether a preference belongs to a database, API, notification scheduler, AI model, local store, or native module. They should see clear categories:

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

Settings should explain consequences before important changes.

## Settings Entry Points

Settings is one of the five primary tabs.

Additional entry points:

- Profile/avatar menu.
- Permission-limited state prompts.
- Calendar source error.
- Notification setup prompt.
- AI disabled state.
- Widget setup.
- Subscription prompt.
- Account/security prompts.

External prompts should deep link to the relevant Settings section, not simply open the top of Settings.

## Settings Screen Anatomy

Default structure:

```text
Safe Area
  ↓
Header
  ↓
Search
  ↓
Account Summary
  ↓
Grouped Settings List
  ↓
Version / Legal Footer
```

Settings should use a stable grouped list pattern with clear rows, icons, titles, short descriptions, current values, and navigation indicators.

## Header

Header content:

- Settings title.
- Optional profile shortcut.
- Search access.

Settings should not show decorative dashboard content.

## Search

Settings search should find:

- Settings sections.
- Specific toggles.
- Permissions.
- Integrations.
- Appearance options.
- AI controls.
- Notification categories.
- Data export.
- Subscription.

Search result selection should open the exact section and, where possible, scroll to the exact row.

## Account Summary

Account summary shows:

- Name or email.
- Avatar if available.
- Sync status.
- Subscription state if relevant.

Actions:

- Open Account.
- Manage Subscription.
- View Sync Status.

The account card should be useful but not oversized.

## Settings Groups

Recommended top-level groups:

```text
Account
Appearance
Calendars
Reminders
Notifications
AI
Focus
Widgets & Live Activities
Apple Watch
Siri Shortcuts
Privacy
Data
Subscription
Help
Advanced
```

Some groups may be hidden until relevant. For example, Apple Watch settings may appear only if Watch support exists.

## Account

Account settings include:

- Profile.
- Email.
- Authentication methods.
- Connected sign-in providers.
- Password management if email auth is used.
- Sign out.
- Delete account.

### Profile

Profile may include:

- Display name.
- Avatar.
- Time zone.
- Locale.

Avoid asking for profile data that does not improve the product.

### Sign Out

If unsynced changes exist:

```text
Some changes have not synced yet.
```

Actions:

- Wait for Sync.
- Sign Out Anyway.
- Cancel.

### Delete Account

Delete account requires:

- Clear explanation.
- Re-authentication.
- Explicit confirmation.

No dark patterns.

## Appearance

Appearance settings include:

- Theme.
- System / Light / Dark.
- Accent preference if supported.
- Timeline density.
- Transparency preference where app-level control exists.
- Focus scene defaults.
- Icon style if supported.

System accessibility settings take precedence:

- Reduce Motion.
- Reduce Transparency.
- High Contrast.
- Dynamic Type.

If a user chooses a visual option that conflicts with accessibility settings, Chrono should explain that system settings override the app preference.

## Calendars

Calendar settings include:

- Connected calendar providers.
- Visible calendars.
- Source colors.
- Sync status.
- Read-only status.
- Add calendar.
- Remove provider.
- Refresh sync.

Calendar source row should show:

- Source name.
- Provider.
- Color.
- Visibility toggle.
- Sync state.

Error example:

```text
Work calendar needs reconnecting.
```

Actions:

- Reconnect.
- Hide.
- Remove.

## Reminders

Reminders settings include:

- Apple Reminders connection.
- Imported reminder lists.
- Default reminder behavior.
- Location reminders if supported.
- Internal Chrono reminder defaults.

If permission is denied:

```text
Reminders access is off.
```

Actions:

- Open System Settings.
- Continue Without Reminders.

## Notifications

Notification settings include:

- Upcoming task reminders.
- Event reminders.
- Daily planning summary.
- Focus reminders.
- Break reminders.
- Weekly review.
- AI suggestions.
- Missed task alerts.
- Quiet hours.
- Notification preview privacy.

Notification categories should be explicit. Users should be able to turn off AI suggestions without losing essential task reminders.

If system notification permission is denied, controls should show disabled state and explain how to enable.

## AI Settings

AI settings define trust boundaries.

Controls:

- AI enabled.
- Natural language parsing.
- Duration estimates.
- Schedule suggestions.
- Daily summaries.
- Weekly insights.
- Focus coach.
- Apply behavior:
  - Suggest only.
  - Preview before applying.
  - Ask for overloaded days.
- Data usage explanation.

Chrono should make clear:

- AI does not silently rearrange meaningful schedule data.
- AI-generated proposals are previewed.
- Users can disable AI suggestions.

AI settings must be written in user language, not model or API language.

## Focus Settings

Focus settings include:

- Default focus mode.
- Default session length.
- Pomodoro work length.
- Short break length.
- Long break length.
- Long break interval.
- Flow Mode preferences.
- Ambient audio defaults.
- Focus scenes.
- Break reminders.
- Focus journal.
- Live Activity behavior.

Focus settings should also include:

- During Focus notification behavior.
- Auto-start timer preference.
- End-session prompt preference.

## Widgets And Live Activities

Settings include:

- Widget privacy.
- Current task display detail.
- Timeline widget detail.
- Lock Screen display.
- Interactive widget actions.
- Live Activity enabled.
- Dynamic Island detail level.

Privacy levels:

- Show full task title.
- Show category only.
- Show generic activity.

Example:

```text
Show "Focus Session" instead of task title on Lock Screen.
```

## Apple Watch

Apple Watch settings may include:

- Watch app enabled.
- Focus controls.
- Complication settings.
- Notification mirroring.
- Privacy detail.

If no Watch is paired or support is not available:

```text
Apple Watch support is not set up.
```

## Siri Shortcuts

Shortcut settings include:

- Add Task.
- Start Focus.
- End Focus.
- Show Next Task.
- Plan My Day.
- Replan Today.

Each shortcut should explain what it does and whether it requires opening the app.

## Privacy

Privacy settings include:

- AI data use explanation.
- Calendar data use.
- Location use.
- Notification preview privacy.
- Widget privacy.
- Analytics preference.
- Crash reporting preference.
- Sensitive insight controls.

Privacy should be concrete.

Good:

```text
Chrono uses calendar event times to avoid scheduling over meetings.
```

Avoid:

```text
We value your privacy.
```

## Data

Data settings include:

- Export data.
- Import data in future.
- Delete local cache.
- Delete all data.
- Sync status.
- Storage usage.
- Recently deleted where supported.

Export should explain included content:

- Tasks.
- Events created in Chrono.
- Categories.
- Focus sessions.
- Settings where appropriate.

Imported provider data may have limitations.

## Subscription

Subscription settings include:

- Current plan.
- Renewal status.
- Manage subscription.
- Restore purchases.
- Premium features.
- Billing help.

Subscription screens must avoid dark patterns.

Free users should understand what is included without feeling punished.

## Help

Help settings include:

- Getting started.
- Contact support.
- Send feedback.
- Report a bug.
- Privacy policy.
- Terms.
- App version.

Help should be concise and route users to practical answers.

## Advanced

Advanced settings may include:

- Reset onboarding.
- Reset AI preferences.
- Clear cached calendar data.
- Diagnostic logs.
- Experimental features if supported.
- Developer diagnostics in non-production builds.

Advanced settings should be separated from ordinary user controls.

## Settings Row Design

Each row should include:

- Icon.
- Title.
- Optional description.
- Current value or status.
- Navigation indicator or toggle.

Rows should have large touch targets and support Dynamic Type.

Rows with destructive actions should be visually separated.

## Toggles

Toggles should apply immediately unless the change has significant consequences.

For significant changes:

- Explain consequence.
- Ask for confirmation.

Example:

Turning off AI entirely:

```text
AI suggestions, summaries, and duration estimates will be disabled. You can turn them back on anytime.
```

Actions:

- Turn Off.
- Cancel.

## Permission States

Settings should show permission status clearly.

States:

- Enabled.
- Disabled.
- Limited.
- Not Determined.
- Needs Reconnect.
- Unsupported.

If a permission requires system settings, provide clear routing:

```text
Open System Settings
```

Do not imply Chrono can change permissions it cannot change directly.

## Empty And Limited States

No connected calendars:

```text
No calendars connected.
```

Action:

```text
Connect Calendar
```

AI disabled:

```text
AI features are off.
```

Action:

```text
Turn On AI
```

No subscription:

```text
You are on the free plan.
```

Action:

```text
View Premium
```

## Error States

Calendar reconnect failed:

```text
Could not reconnect calendar.
```

Actions:

- Try Again.
- Remove Calendar.

Export failed:

```text
Export could not be prepared.
```

Actions:

- Try Again.
- Contact Support.

Subscription restore failed:

```text
Purchases could not be restored.
```

Actions:

- Try Again.

## Offline Behavior

Settings offline behavior:

Available offline:

- Appearance.
- Focus defaults.
- Local notification preferences.
- AI preference toggles stored locally.
- View cached account info.

Limited offline:

- Account changes.
- Subscription.
- Calendar reconnect.
- Data export.
- Delete account.

Offline message:

```text
Some account and sync settings require internet.
```

## Accessibility

Settings must support:

- VoiceOver.
- Dynamic Type.
- Keyboard navigation on iPad.
- Switch Control.
- High Contrast.
- Reduce Motion.
- Clear labels and values.

Toggle VoiceOver example:

```text
AI schedule suggestions, on. Double tap to turn off.
```

Calendar source example:

```text
Work calendar. Google Calendar. Visible. Sync failed. Double tap for options.
```

## Privacy And Trust

Settings is where users verify control.

Requirements:

- Data export must be visible.
- Delete account must be available without dark patterns.
- AI data use must be explained.
- Permission state must be accurate.
- Notification privacy must be controllable.
- Widget and Lock Screen detail must be controllable.

## Settings Review Checklist

Use this checklist when evaluating Settings:

- Is it organized by user intent?
- Can users find permissions and integrations?
- Can users disable AI features?
- Can users control notification categories?
- Can users manage privacy for widgets and Live Activities?
- Are destructive actions separated and confirmed?
- Are account export and deletion visible?
- Does Settings work with Dynamic Type?
- Are offline limitations clear?
- Are provider sync errors actionable?

## Decision Summary

Settings should:

- Be one of Chrono's five primary tabs.
- Provide durable control over account, appearance, calendars, reminders, notifications, AI, focus, widgets, Live Activities, privacy, data, subscription, help, and advanced settings.
- Use predictable grouped navigation.
- Be searchable.
- Explain permission and privacy implications.
- Avoid dark patterns.
- Support accessibility and offline-limited states.

