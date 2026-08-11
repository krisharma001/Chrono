# Authentication

## Purpose

This document defines Chrono's authentication experience. Authentication should establish user identity, protect private schedule data, enable sync, and support premium features without making the product feel heavy before the user understands its value.

Chrono handles sensitive personal data: tasks, calendar events, routines, focus history, locations, productivity patterns, and AI planning context. Authentication must be trustworthy, native-feeling, accessible, and recoverable.

This document specifies product behavior, not implementation code.

## Authentication Thesis

Authentication should feel like a quiet doorway, not a wall.

Chrono should make it clear why signing in matters:

- Sync across devices.
- Secure backup.
- Calendar integration.
- AI planning history.
- Widgets and Live Activities continuity.
- Subscription access.

But Chrono should avoid overwhelming the user with account mechanics before they understand the product. The authentication flow should be short, familiar, and aligned with iOS expectations.

## Authentication Goals

Authentication must:

- Identify the user securely.
- Protect private data.
- Support cross-device sync.
- Support account recovery.
- Support subscription state.
- Support future integrations.
- Work with onboarding.
- Respect platform sign-in expectations.
- Avoid unnecessary friction.

## Supported Authentication Methods

V1 should support:

- Continue with Apple.
- Continue with Google.
- Email sign in.
- Email sign up.

Future options may include:

- Passkeys.
- Magic link.
- Enterprise or education SSO.

Continue with Apple should be the preferred first option on iOS because it aligns with platform trust and privacy expectations.

## Authentication Entry Points

Authentication may appear from:

- First app launch.
- Attempting to enable sync.
- Attempting to use AI features requiring account identity.
- Restoring subscription.
- Opening a protected deep link.
- Re-authentication for sensitive actions.
- Session expiration.

Authentication should not appear unexpectedly in the middle of a low-risk local action unless required.

## Pre-Authentication State

Chrono may support a limited pre-authentication state if future implementation chooses to allow exploration before account creation.

Allowed pre-auth capabilities may include:

- View welcome.
- Complete part of onboarding.
- Create local-only sample plan.
- Try Quick Add locally.
- See a demo Today screen.

Restricted capabilities:

- Cross-device sync.
- Persistent cloud backup.
- Calendar sync.
- AI planning requiring server-side processing.
- Premium entitlement.
- Data export from cloud.

If local exploration is supported, the app must clearly distinguish local-only data from synced data and provide a path to attach local data to an account.

## Welcome Screen

The welcome screen should be calm, concise, and product-specific.

It should communicate:

- Chrono helps plan time, not just tasks.
- Sign in enables secure sync and intelligent planning.
- The user controls permissions and AI behavior.

Primary action:

```text
Continue with Apple
```

Secondary actions:

```text
Continue with Google
Continue with Email
```

Optional:

```text
Explore First
```

Only include Explore First if the product actually supports local exploration.

## Sign In With Apple

Continue with Apple should use native platform behavior.

### Requirements

The button should follow Apple presentation expectations.

Chrono should support:

- Private relay email.
- Real email.
- Existing account matching where safe.
- Account linking where necessary.

After successful Apple sign-in:

- If user is new, route to Onboarding.
- If user exists and onboarding is complete, route to Today.
- If user exists but onboarding is incomplete, resume Onboarding.
- If user opened a deep link, route after required setup.

### Failure States

If Apple sign-in is canceled:

```text
Sign in canceled.
```

No error styling is needed unless cancellation blocks a required action.

If Apple sign-in fails:

```text
Could not sign in with Apple. Try again or use another method.
```

Actions:

- Try Again.
- Continue with Google.
- Continue with Email.

## Sign In With Google

Google sign-in should be available for users whose calendar and email ecosystem already uses Google.

### Requirements

Google authentication should not automatically imply calendar access. Calendar permission must be requested separately with clear explanation.

After successful Google sign-in:

- Route according to onboarding state.
- Offer Google Calendar connection during onboarding or later settings.

### Failure States

If Google sign-in is canceled, treat as a quiet cancellation.

If Google sign-in fails, show recoverable error with alternate methods.

## Email Authentication

Email authentication should support sign in and sign up.

### Sign Up Fields

Minimum fields:

- Email.
- Password.

Optional later:

- Name.

Do not ask for unnecessary profile information during sign up. Onboarding can collect planning preferences separately.

### Password Requirements

Password requirements should be clear before submission.

The interface should avoid hostile validation. It should guide the user:

```text
Use at least 8 characters.
```

Additional requirements may be added depending on security policy, but should not become excessive.

### Email Verification

If email verification is required:

1. User signs up.
2. Chrono sends verification email.
3. App shows verification state.
4. User can resend email.
5. User can change email if typed incorrectly.
6. After verification, user continues onboarding or Today.

Verification should not lose entered onboarding context.

### Forgot Password

Forgot password flow:

1. User taps Forgot Password.
2. User enters email.
3. Chrono sends reset instructions if account exists.
4. App shows neutral confirmation:

```text
If an account exists for this email, reset instructions have been sent.
```

This avoids account enumeration.

## Account Linking

Users may authenticate with multiple methods over time.

Account linking should prevent duplicate accounts where possible.

Examples:

- User signed up with email, later uses Google with same email.
- User used Apple private relay, later adds real email.
- User connects Google Calendar after signing in with Apple.

Account linking must be careful and explicit when identity is uncertain.

If Chrono detects a likely duplicate:

```text
This email may already be connected to another Chrono account.
```

Actions:

- Sign in to existing account.
- Contact support.
- Continue if safe and allowed.

## Session Management

Chrono should keep users signed in unless security requires re-authentication.

Session states:

- Signed out.
- Signed in.
- Session refreshing.
- Session expired.
- Re-authentication required.

If a session expires while the user is using the app, Chrono should preserve local changes and ask the user to sign in again.

Message:

```text
Please sign in again to keep syncing your schedule.
```

The user should not lose edits because a token expired.

## Re-Authentication

Sensitive actions may require re-authentication.

Sensitive actions:

- Delete account.
- Export all data.
- Change primary email.
- Disconnect all sync.
- View or change billing where required.

Re-authentication should be specific:

```text
Confirm it is you before deleting your account.
```

Do not use vague security prompts.

## Authentication And Onboarding Relationship

Authentication and onboarding are separate but connected.

Routing rules:

- New authenticated user goes to Onboarding.
- Existing authenticated user with incomplete onboarding resumes Onboarding.
- Existing authenticated user with complete onboarding goes to Today.
- User who signs out returns to Authentication.
- User who signs back in should resume the correct app state.

Onboarding should not ask for account credentials again.

Authentication should not collect planning preferences.

## Sign Out Flow

Sign out lives in Settings under Account.

Primary path:

1. User opens Settings.
2. User opens Account.
3. User taps Sign Out.
4. Chrono explains local implications.
5. User confirms.
6. Chrono signs out and returns to Authentication.

If there are unsynced local changes:

```text
Some changes have not synced yet.
```

Actions:

- Wait for Sync.
- Sign Out Anyway.
- Cancel.

Sign Out Anyway should be treated carefully and may be disabled if data loss risk is high.

## Delete Account Flow

Delete Account is destructive and must be deliberate.

Primary path:

1. User opens Settings.
2. User opens Account or Data.
3. User taps Delete Account.
4. Chrono explains:
   - What will be deleted.
   - What may remain for legal or billing reasons.
   - Whether deletion is immediate or scheduled.
   - What happens to subscriptions.
5. User re-authenticates.
6. User confirms with explicit action.
7. Chrono processes deletion.
8. User is signed out.

Delete account should not rely on Undo. It requires confirmation and re-authentication.

## Error States

Authentication errors must be clear and recoverable.

### Invalid Credentials

```text
Email or password is incorrect.
```

Actions:

- Try Again.
- Forgot Password.

### Network Unavailable

```text
You are offline. Connect to the internet to sign in.
```

Actions:

- Retry.
- Continue Offline if supported.

### Account Exists

```text
An account already exists with this email.
```

Actions:

- Sign In.
- Reset Password.

### Too Many Attempts

```text
Too many attempts. Try again in a few minutes.
```

Actions:

- Forgot Password where safe.

### Provider Failure

```text
Google sign-in is unavailable right now.
```

Actions:

- Try Again.
- Use Another Method.

## Loading States

Authentication loading states should be specific.

Examples:

```text
Signing in...
Creating account...
Checking session...
Sending reset email...
Verifying email...
```

Buttons should prevent duplicate submissions while loading.

## Privacy Requirements

Authentication must communicate privacy through behavior.

Requirements:

- Do not reveal whether an email exists during password reset.
- Do not show private schedule data before authentication.
- Do not request calendar permissions as part of Google sign-in without explanation.
- Do not force unnecessary profile fields.
- Respect Sign in with Apple private relay.
- Provide account deletion and export paths.

## Accessibility Requirements

Authentication screens must support:

- VoiceOver labels for all fields and buttons.
- Clear error announcements.
- Dynamic Type.
- Password manager integration.
- Keyboard navigation on iPad.
- High contrast.
- Reduce Motion.
- Large touch targets.

Error messages should be associated with their fields.

Focus should move predictably after errors.

## Security Requirements

The implementation documents will define technical security details, but product-level requirements are:

- Use secure authentication providers.
- Never store plaintext passwords.
- Support secure session refresh.
- Protect account deletion behind re-authentication.
- Avoid account enumeration.
- Preserve unsynced edits during session refresh.
- Sign out should clear or protect local private data according to user choice and platform rules.

## Authentication Success Metrics

Authentication succeeds when:

- New users can sign in quickly.
- Users understand why sign-in is useful.
- Users do not lose work due to session issues.
- Users can recover accounts.
- Users trust that data is protected.
- Users can leave or delete accounts without dark patterns.

## Decision Summary

Chrono authentication should:

- Prefer native, trusted sign-in options.
- Support Apple, Google, and email.
- Route cleanly into onboarding or Today.
- Protect private schedule data.
- Avoid unnecessary friction.
- Preserve local edits during session problems.
- Provide recovery, sign-out, export, and deletion paths.
- Treat Google identity and Google Calendar access as separate permissions.
- Support accessibility and privacy from the start.

