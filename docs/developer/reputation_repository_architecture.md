# Reputation Repository Architecture

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

Repositories isolate SQL from business logic.

The Reputation Service should understand:

```text
trust
cooldowns
tiers
notifications
```

Repositories should understand:

```text
tables
queries
indexes
transactions
```

This separation improves:

- maintainability
- testing
- migrations
- future scalability

---

# Architecture

```text
commands

↓

ReputationService

↓

repositories

↓

PostgreSQL
```

---

# Design Rule

Services contain business rules.

Repositories contain database access.

Never mix them.

---

# Repositories

Phase 1:

```text
ReputationRepository

ReputationStatsRepository

ReputationPairRepository
```

Future:

```text
ReputationAnalyticsRepository

ReputationFlagRepository

ReputationLegacyRepository
```

---

# ReputationRepository

Responsible for:

```text
insertEvent()

revokeEvent()

findEventById()

getHistory()

getRecentRecognitions()

getLeaderboard()

calculateCurrentReputation()
```

---

## insertEvent()

Creates:

```text
MEMBER_GIVE

MOD_AWARD

SYSTEM

ADJUSTMENT
```

Returns:

```text
eventId
```

---

## revokeEvent()

Soft-removes event.

Updates:

```text
revoked_at

revoked_by

revocation_reason
```

Never deletes rows.

---

## getHistory()

Returns:

```text
source

giver

recipient

reason

date

revoked status
```

Used by:

```text
/rep history
```

---

## calculateCurrentReputation()

Source of truth:

```sql
SUM(amount)
WHERE revoked_at IS NULL
```

Ledger always wins.

---

# ReputationStatsRepository

Purpose:

Performance cache.

Not authority.

---

Responsible for:

```text
getStats()

updateStats()

incrementGiven()

incrementReceived()

updateUniqueCounts()
```

---

Tracks:

```text
current_reputation

total_given

total_received

unique_givers

unique_recipients
```

---

Rule:

If cache and ledger disagree:

Ledger wins.

---

# ReputationPairRepository

Purpose:

Pair cooldown support.

---

Functions:

```text
getLastPairInteraction()

updatePairInteraction()
```

Used for:

```text
7-day cooldown
future pair analytics
```

---

# Future Analytics Repository

Purpose:

Community health.

---

Functions:

```text
getPairConcentration()

getGrowthVelocity()

getUniqueGiverRatio()

getSuspiciousPatterns()
```

No automatic punishments.

Only information.

---

# Future Flag Repository

Stores:

```text
PAIR_FARMING

ALT_SUSPECT

MANUAL_REVIEW
```

Functions:

```text
createFlag()

resolveFlag()

getActiveFlags()
```

---

# Query Philosophy

Repositories should expose:

Good:

```text
getProfile()

getLeaderboard()
```

Avoid:

```text
executeRawSQL()
```

Higher layers should not care about tables.

---

# Transactions

Multiple writes should occur together.

Example:

Give reputation:

```text
insert event

update stats

update pair history

commit
```

Failure:

```text
rollback
```

Never allow partial success.

---

# Multi-Server Rule

Every query requires:

```text
guild_id
```

No assumptions.

No globals.

---

# Error Philosophy

Repositories should throw:

```text
DatabaseError
NotFoundError
ConstraintError
```

Services convert these into:

```text
friendly messages
```

Repositories should never know Discord exists.

---

# Testing

Repositories should be independently testable.

Mock services.

Test:

```text
event creation

revocation

leaderboards

history

pair cooldowns
```

---

# Final Principle

Repositories remember facts.

Services understand meaning.
