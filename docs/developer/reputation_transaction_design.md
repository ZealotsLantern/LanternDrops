# Reputation Transaction Design

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

The Reputation System must preserve trust.

Trust should never be corrupted by:

- partial writes
- duplicate events
- race conditions
- failed notifications
- server crashes

Transactions exist to ensure that reputation remains consistent.

---

# Philosophy

A reputation action should either:

```text
completely succeed
```

or

```text
completely fail
```

Never:

```text
half succeed
```

---

# Atomicity

Good:

```text
event inserted

stats updated

pair history updated

commit
```

Bad:

```text
event inserted

stats failed

corrupted state
```

Everything inside the transaction succeeds together.

---

# Source of Truth

Authority:

```text
reputation_events
```

Support tables:

```text
user_reputation_stats

reputation_pair_history
```

are caches.

If corruption occurs:

Ledger wins.

Always.

---

# Member Give Flow

Joshua gives Raven reputation.

---

Step 1

Validate:

```text
not self

not bot

global cooldown

pair cooldown
```

---

Step 2

Begin transaction.

---

Step 3

Insert:

```text
reputation_events
```

---

Step 4

Update:

```text
user_reputation_stats
```

---

Step 5

Update:

```text
reputation_pair_history
```

---

Step 6

Commit.

---

Step 7

Publish events.

---

Important:

Events occur after commit.

---

# Moderator Award Flow

Begin transaction.

Insert:

```text
MOD_AWARD
```

Update stats.

Commit.

Publish events.

---

# Revocation Flow

Begin transaction.

Update:

```text
revoked_at

revoked_by

revocation_reason
```

Recalculate cache.

Commit.

Publish:

```text
REPUTATION_REVOKED
```

---

# Event Publication

Must happen:

AFTER

transaction success.

---

Good:

```text
commit

publish event
```

Bad:

```text
publish

rollback
```

Never announce actions that never happened.

---

# Failure Examples

## Stats Update Failure

Given:

```text
event inserted

stats update crashes
```

Expected:

```text
rollback entire transaction
```

No reputation granted.

---

## Pair History Failure

Expected:

```text
rollback
```

No partial state.

---

## Database Disconnect

Expected:

```text
rollback
```

No corruption.

---

# Notification Failure

Notifications are NOT part of the transaction.

Example:

```text
transaction succeeds

Discord channel missing
```

Expected:

```text
reputation remains valid
notification skipped
```

Trust matters more than messages.

---

# Achievement Failure

Example:

```text
reputation succeeds

AchievementService crashes
```

Expected:

```text
retry later
```

No rollback.

---

# Analytics Failure

Example:

```text
pair metrics fail
```

Expected:

```text
reputation remains valid
analytics catch up later
```

---

# Multi-Server Rule

Every transaction must include:

```text
guild_id
```

Never assume:

```text
single server
```

---

# Duplicate Submission Protection

Possible causes:

```text
double-click

Discord retry

network interruption
```

System should avoid:

```text
duplicate reputation events
```

Strategies:

```text
unique constraints

cooldown checks

idempotency keys later
```

---

# Concurrent Requests

Scenario:

Joshua issues:

```text
/rep give Raven
```

twice simultaneously.

Expected:

```text
one succeeds

one fails
```

Never:

```text
+2 reputation
```

---

# Cache Recovery

If:

```text
user_reputation_stats
```

becomes corrupted.

Recovery:

Rebuild from:

```sql
SUM(amount)
FROM reputation_events
WHERE revoked_at IS NULL
```

The ledger survives.

Caches are disposable.

---

# Transaction Size

Transactions should remain small.

Good:

```text
insert event

update stats

update pair history
```

Avoid:

```text
notifications

Discord API

analytics

embeds
```

External systems belong outside.

---

# Rollback Philosophy

Rollback should leave the database as if the action never happened.

No ghosts.

No fragments.

No inconsistencies.

---

# Testing

Verify:

```text
mid-transaction failures

duplicate requests

concurrent requests

rollback behavior

cache rebuild
```

---

# MMO Principle

Memories should be durable.

Trust should survive crashes.

History should survive bugs.

---

# Final Principle

A Lantern should never lose trust because software stumbled.

Transactions exist to protect the story.
