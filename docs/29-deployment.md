# Deployment

## Purpose

This document defines Chrono's future deployment and release strategy. It covers environments, release channels, app distribution, backend deployment, migrations, monitoring, privacy requirements, and rollback expectations.

This repository is documentation-only.

## Deployment Thesis

Chrono should release carefully because it manages personal time.

Shipping fast is less important than preserving user trust. Calendar sync, notifications, data migrations, and AI schedule changes must be deployed with caution.

## Environments

Recommended environments:

```text
Local
Development
Staging
Production
```

Staging should use production-like data shape without exposing real private user data.

## Mobile Release Channels

Release channels:

- Internal development builds.
- TestFlight internal.
- TestFlight external.
- App Store production.

Each release should include:

- Build notes.
- Known risks.
- Migration notes.
- Rollback plan where applicable.

## Backend Deployment

Backend changes include:

- Database migrations.
- Edge functions.
- API changes.
- Auth configuration.
- Notification workers.
- Calendar sync jobs.
- AI workflow updates.

Backend deployments should be backward compatible with current mobile versions where possible.

## Database Migrations

Migration rules:

- Never drop user data without tested migration.
- Prefer additive migrations first.
- Backfill safely.
- Test migrations on staging.
- Include rollback strategy where possible.
- Preserve RLS.

High-risk migrations:

- Timeline item schema changes.
- Recurrence changes.
- Calendar source changes.
- Account deletion changes.
- AI proposal schema changes.

## Feature Flags

Use feature flags for:

- New AI workflows.
- Calendar sync providers.
- Live Activities.
- Watch app integration.
- Major timeline interaction changes.
- Subscription changes.

Flags should allow gradual rollout and quick disable.

## Monitoring

Monitor:

- Crash rate.
- App launch time.
- Today load time.
- Calendar sync failures.
- Notification delivery issues.
- AI proposal failures.
- Sync conflicts.
- Account deletion/export failures.

Do not log private task titles or sensitive calendar content.

## Privacy And App Store

App Store preparation must include:

- Privacy labels.
- Permission purpose strings.
- Subscription disclosures.
- Account deletion support.
- Data export support if promised.
- AI data use explanation.

Permission copy must be honest and specific.

## Rollback

Rollback plans should exist for:

- Backend API failures.
- Calendar sync failures.
- AI proposal failures.
- Notification worker failures.
- Bad mobile release.

Mobile rollback may require releasing a new build, so risky changes should be feature-flagged.

## Release Checklist

Before release:

- Tests pass.
- Accessibility audit complete.
- Migration tested.
- Privacy copy reviewed.
- Permission flows tested.
- Offline behavior tested.
- Sync tested.
- Notifications tested.
- AI proposal apply/undo tested.
- Monitoring dashboards ready.

## Decision Summary

Chrono deployment should:

- Use staged environments.
- Release through TestFlight before production.
- Treat migrations carefully.
- Use feature flags for risky features.
- Monitor trust-critical systems.
- Preserve privacy in logs and analytics.
- Maintain rollback paths.

