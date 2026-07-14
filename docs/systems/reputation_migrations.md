# Reputation Migrations

## Status

Phase 6.5 Migration Design

Implementation Status: Future

---

# Purpose

This document defines how the Reputation System should be introduced into the database.

The goals are:

- safe migrations
- rollback protection
- auditability
- future scalability
- minimal schema rewrites

---

# Philosophy

Prefer:

```text
additive migrations
```

Avoid:

```text
destructive migrations
```

Never remove history.

Never rewrite the ledger.

---

# Migration Order

Recommended sequence:

```text
001_create_reputation_events.sql

002_create_reputation_stats.sql

003_add_reputation_indexes.sql

004_create_reputation_cooldowns.sql

005_create_reputation_pair_history.sql

006_create_reputation_flags.sql
```

Not all tables are required immediately.

---

# Phase 1

## reputation_events

Purpose:

Source of truth.

---

Columns:

```text
id
guild_id
recipient_discord_id
giver_discord_id
amount
source
reason
created_at
revoked_at
revoked_by
revocation_reason
```

---

# Indexes

Recommended:

```text
(guild_id, recipient_discord_id)

(guild_id, giver_discord_id)

(created_at)

(source)

(revoked_at)
```

---

# Phase 2

## user_reputation_stats

Purpose:

Performance cache.

Not authority.

---

Fields:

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

Rule:

If cache disagrees with ledger:

Ledger wins.

---

# Phase 3

## reputation_pair_history

Purpose:

Pair cooldown support.

Tracks:

```text
guild_id

giver_discord_id

recipient_discord_id

last_given_at
```

---

Supports:

```text
7-day pair cooldown
future analytics
```

---

# Phase 4

## reputation_flags

Purpose:

Future abuse tracking.

Fields:

```text
id

guild_id

discord_id

flag_type

notes

created_at

resolved_at
```

---

Examples:

```text
PAIR_FARMING

ALT_SUSPECT

MANUAL_REVIEW
```

---

# Future Tables

Possible additions:

---

## reputation_analytics

Stores:

```text
pair concentration

growth rate

community metrics
```

---

## reputation_notifications

Stores:

```text
notification history
```

---

## reputation_mail

Future mailbox system.

---

## reputation_legacy

Long-term memorial records.

---

# Rollback Philosophy

Never:

```sql
DROP TABLE reputation_events;
```

Never destroy history.

Instead:

```text
disable feature
preserve data
```

---

# Upgrade Philosophy

Add:

```text
new tables

new indexes

new columns
```

Avoid:

```text
breaking changes
```

---

# Multi-Server Rule

Every table should contain:

```text
guild_id
```

No exceptions.

---

# Source of Truth

Always:

```text
reputation_events
```

Everything else is cache or support infrastructure.

---

# Final Principle

Trust should survive migrations.

History should outlive implementations.
