# Reputation Cache Strategy

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

Caches exist to improve performance.

They do not own truth.

The purpose of caching is to:

- reduce query cost
- improve response speed
- support future analytics
- scale gracefully

Caches should always be considered disposable.

---

# Core Principle

Authority:

```text
reputation_events
```

Performance:

```text
user_reputation_stats
```

If the two disagree:

```text
reputation_events wins
```

Always.

---

# Philosophy

Good:

```text
history is permanent

cache is rebuildable
```

Bad:

```text
cache becomes authority
```

The ledger remembers.

The cache accelerates.

---

# Cache Table

Recommended:

```text
user_reputation_stats
```

---

# Fields

```text
guild_id

discord_id

current_reputation

total_given

total_received

unique_givers

unique_recipients

first_received_at

last_received_at

updated_at
```

---

# Purpose of Each Field

---

## current_reputation

Supports:

```text
/rep profile

leaderboards

tier calculations
```

Avoids:

```sql
SUM(amount)
```

every request.

---

## total_given

Supports:

```text
generosity achievements

statistics

future analytics
```

---

## total_received

Supports:

```text
profiles

milestones

community metrics
```

---

## unique_givers

Supports:

```text
FRIEND_OF_TRAVELERS

COMMUNITY_PILLAR

breadth-of-recognition principle
```

---

## unique_recipients

Supports:

```text
OPEN_HEART

TRAVELING_FLAME

community outreach metrics
```

---

## first_received_at

Supports:

```text
legacy achievements

long-term statistics
```

---

## last_received_at

Supports:

```text
recent activity

future timelines
```

---

# Update Strategy

When reputation is awarded:

Transaction:

```text
insert event

update stats cache

update pair history

commit
```

Events publish afterward.

---

# Cache Reads

Preferred:

```text
/rep profile

leaderboards

statistics
```

should read from:

```text
user_reputation_stats
```

not the ledger.

---

# Cache Rebuild

Source:

```text
reputation_events
```

Procedure:

```sql
SUM(amount)
WHERE revoked_at IS NULL
```

Recalculate:

```text
current_reputation

total_given

total_received

unique_givers

unique_recipients
```

---

# Recovery Philosophy

Corrupted cache:

Acceptable.

Corrupted ledger:

Disaster.

Protect the ledger.

Rebuild the cache.

---

# Leaderboard Performance

Without cache:

```sql
SUM(amount)
GROUP BY recipient
```

Expensive.

---

With cache:

```sql
ORDER BY current_reputation
```

Fast.

---

# Tier Performance

Without cache:

Repeated aggregation.

---

With cache:

Simple lookup.

---

# Achievement Performance

Unique giver achievements:

Good:

```text
unique_givers field
```

Avoid:

Scanning entire ledger every time.

---

# Pair History Cache

Table:

```text
reputation_pair_history
```

Purpose:

```text
7-day cooldown
```

Fields:

```text
guild_id

giver_discord_id

recipient_discord_id

last_given_at
```

---

# Future Analytics Cache

Possible:

```text
reputation_analytics
```

Stores:

```text
pair concentration

growth velocity

distribution metrics
```

These are derived.

Never authoritative.

---

# Cache Rebuild Command

Future admin tool:

```text
/rep rebuild
```

Purpose:

Repair caches.

Procedure:

```text
scan ledger

recalculate stats

replace cache
```

Should not affect history.

---

# Scheduled Rebuilds

Optional.

Examples:

```text
daily

weekly

manual only
```

Purpose:

Detect drift.

Not required initially.

---

# Multi-Server Rule

Every cache table includes:

```text
guild_id
```

No exceptions.

---

# Memory Cache

Future possibility:

```text
Redis
```

Purpose:

Very high scale.

Not required.

PostgreSQL cache tables are sufficient.

---

# Failure Philosophy

Cache update fails:

Rollback transaction.

Cache read fails:

Fallback to ledger.

System slows down.

System remains correct.

Correctness matters more than speed.

---

# Testing

Verify:

```text
cache rebuild

cache corruption

leaderboard consistency

tier consistency

unique giver counts

cache fallback behavior
```

---

# MMO Principle

Performance should be invisible.

Truth should be indestructible.

---

# Final Principle

Caches are tools.

History is sacred.

If forced to choose between speed and truth,

always choose truth.
