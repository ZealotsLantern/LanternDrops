# Reputation Database Design

## Status

Phase 6.5 Architecture

Implementation Status: Not yet implemented

---

# Philosophy

The Reputation System should be built as an event ledger.

Never treat reputation as a single number.

A reputation score is merely a summary.

The events themselves are the source of truth.

---

# Design Goals

The database architecture should provide:

- Multi-server support
- Auditability
- Soft deletion
- Abuse investigation
- Future analytics
- Safe migrations
- Low maintenance
- MMO-scale durability

---

# Core Principle

Bad:

```text
users
-------
discord_id
reputation
```

This destroys history.

It becomes impossible to answer:

- Who awarded reputation?
- Why?
- When?
- Was it legitimate?
- Was it reversed?

---

Good:

```text
reputation_events
```

Every reputation action becomes a permanent record.

Totals are derived from events.

---

# Table

reputation_events

---

# Columns

### id

```text
BIGSERIAL PRIMARY KEY
```

Unique event identifier.

Never reused.

---

### guild_id

```text
TEXT NOT NULL
```

Supports multi-server architecture.

---

### recipient_discord_id

```text
TEXT NOT NULL
```

User receiving reputation.

---

### giver_discord_id

```text
TEXT
```

User giving reputation.

Nullable because:

SYSTEM events may not have a giver.

---

### amount

```text
INTEGER NOT NULL
```

Examples:

```text
+1
+3
-1
```

Avoid decimals.

Reputation should remain whole numbers.

---

### source

```text
TEXT NOT NULL
```

Recommended values:

```text
MEMBER_GIVE
MOD_AWARD
SYSTEM
ADJUSTMENT
```

Future:

```text
MENTORSHIP
EVENT
NPC
```

---

### reason

```text
TEXT NOT NULL
```

Human explanation.

Examples:

```text
Helped organize movie night.

Hosted tournament.

Answered questions for new players.
```

---

### created_at

```text
TIMESTAMPTZ NOT NULL
```

Timestamp of creation.

---

### revoked_at

```text
TIMESTAMPTZ
```

Nullable.

Null means:

Event still active.

---

### revoked_by

```text
TEXT
```

Moderator responsible.

Nullable.

---

### revocation_reason

```text
TEXT
```

Reason for removal.

---

# Soft Deletion

Never delete reputation rows.

Never.

Bad:

```sql
DELETE FROM reputation_events
WHERE id = 182;
```

Good:

```text
revoked_at = timestamp
revoked_by = moderator_id
revocation_reason = reason
```

This preserves history forever.

---

# Source of Truth

The reputation score should be computed as:

```sql
SUM(amount)
WHERE revoked_at IS NULL
```

Example:

| Event | Amount |
|--------|------|
| 1 | +1 |
| 2 | +1 |
| 3 | +3 |
| 4 | -1 |
| 5 | +1 |

Current score:

```text
5
```

---

# Cached Totals

Eventually we may introduce:

```text
user_reputation
```

Example:

```text
guild_id
discord_id
current_reputation
updated_at
```

Purpose:

Performance only.

Not authority.

---

## Important Rule

If cache and ledger disagree:

The ledger wins.

Always.

---

# Recommended Indexes

## Recipient

```sql
(guild_id, recipient_discord_id)
```

Used for:

```text
/rep profile
```

---

## Giver

```sql
(guild_id, giver_discord_id)
```

Used for:

```text
rep statistics
```

---

## Event History

```sql
(created_at)
```

Used for:

```text
history
analytics
```

---

## Source

```sql
(source)
```

Used for:

```text
system reports
```

---

## Revoked Events

```sql
(revoked_at)
```

Used for moderation review.

---

# Pair Analytics

Future anti-abuse systems may query:

```text
giver + recipient
```

Recommended index:

```sql
(guild_id, giver_discord_id, recipient_discord_id)
```

This supports:

```text
reputation trading detection
```

---

# Same Recipient Cooldown

Example query:

Joshua → Raven

Last reputation:

June 1

Cooldown:

7 days

Current date:

June 4

Result:

Command denied.

---

This check should use:

```text
created_at
revoked_at
giver
recipient
```

Only active events matter.

---

# Reputation History

A profile should show:

Recent events.

Not entire history.

Recommended:

Last 3 positive events.

Example:

```text
Hosted movie night.

Explained the quest board.

Helped new players.
```

Full history belongs to moderators.

---

# Negative Reputation

Phase 1:

No negative reputation.

Avoid:

```text
downvotes
dislikes
punishment scores
```

These create toxicity.

---

Moderator corrections should use:

```text
revocations
```

instead.

---

# Why Not Downvotes?

Downvotes create:

- grudges
- retaliation
- popularity wars
- moderator workload

The Lantern should feel hopeful.

We reward kindness.

We do not publicly score failures.

---

# Transaction Safety

When reputation is awarded:

The following must occur together:

1.

Insert event.

2.

Update cached total.

3.

Create notification.

4.

Award achievements.

5.

Update statistics.

---

These operations should occur inside one transaction.

Failure should roll back everything.

---

# Future Tables

Possible additions:

---

## reputation_daily_limits

Tracks:

```text
guild_id
discord_id
last_given_at
```

Purpose:

24-hour cooldown.

---

## reputation_pair_history

Tracks:

```text
giver
recipient
last_given_at
```

Purpose:

7-day pair cooldown.

---

## reputation_stats

Tracks:

```text
total_given
total_received
first_received_at
last_received_at
```

Performance cache.

---

## reputation_suspicious_activity

Stores:

```text
pair farming
alt detection
manual flags
```

Future moderation tools.

---

# Analytics Possibilities

Future reports:

```text
Top helpers

Most generous members

Community mentors

Most active event hosts
```

Not rankings.

Insights.

---

# MMO Principle

Reputation is a long-term social stat.

It should resemble:

```text
Honor
Trust
Renown
Standing
```

not:

```text
Damage
Gold
Power
```

---

# Scaling

100 users:

Easy.

500 users:

Easy.

5000 users:

Easy.

100,000 events:

Easy.

1 million events:

Still comfortable for PostgreSQL.

The ledger architecture scales naturally.

---

# Final Design Rule

Reputation should never forget.

Trust is accumulated through stories.

Stories are events.

Events are forever.
