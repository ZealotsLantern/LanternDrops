# Guidance Service Architecture

Phase 7.1 intentionally avoids creating a large Guidance subsystem.

The purpose of this phase is to recognize stewardship using existing infrastructure whenever possible.

---

# Philosophy

Favor extension over expansion.

The fewer moving parts required to support guidance, the easier the system will be to maintain over the life of the project.

Complexity should be earned.

---

# Existing Services

Most guidance behavior should integrate with existing modules.

## Reputation Module

Responsible for:

- Community trust.
- Reputation history.
- Reputation notifications.

Guidance should not modify reputation formulas.

---

## Achievement Module

Responsible for:

- Guidance achievements.
- Milestone tracking.
- Achievement rewards.
- Notifications.

This should be the primary integration point.

---

## Profile Module

Responsible for:

- Displaying guidance statistics.
- Showing titles.
- Displaying trusted guide recognition.

Profile displays should remain informational.

---

## Notification Module

Responsible for:

- Guidance achievement notifications.
- Trusted guide announcements.
- Low-noise celebration events.

Notifications should remain restrained.

---

## Sharing Module

Responsible for:

- Optional social cards.
- Achievement sharing.

Sharing should always remain optional.

---

# Optional Future Service

guidanceService.ts

Purpose:

Provide lightweight tracking for newcomer support events.

Responsibilities:

- Register guidance events.
- Validate interactions.
- Enforce cooldowns.
- Detect duplicates.
- Supply profile statistics.

This service should remain intentionally small.

---

# Avoid

Avoid creating:

- guidanceXPService.ts
- mentorLevelService.ts
- mentorCurrencyService.ts
- mentorLeaderboardService.ts
- mentorRankService.ts

These services introduce unnecessary complexity.

---

# Event Hooks

Potential future hooks:

### New Member Join

May create onboarding opportunities.

---

### Welcome Interaction

May register guidance events.

---

### Newcomer Acknowledgement

May trigger achievements.

---

### Reputation Event

May contribute to broader trust systems.

---

# Data Ownership

Guidance should own as little data as possible.

Prefer referencing:

- achievements
- profiles
- reputation
- notifications

rather than duplicating information.

---

# Multi-Server Support

All guidance interactions must remain guild-specific.

No global guide system should exist.

---

# Testing Philosophy

Guidance systems should prioritize:

- Abuse prevention.
- Duplicate detection.
- Cooldown validation.
- Unique traveler counting.
- Multi-server isolation.

Functional simplicity is preferred over feature count.

---

# Refactoring Rule

Before creating a new service, ask:

Can an existing service handle this responsibility?

If yes, extend the existing service.

---

# Hard Rule

Guidance should remain one of the smallest systems in the codebase.

Its purpose is to support culture.

Not replace culture.

---

# Final Principle

The best stewardship systems are almost invisible.

Members should remember the people who helped them.

Not the software that recorded it.
