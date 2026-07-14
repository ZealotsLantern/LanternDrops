# Reputation Test Plan

## Status

Phase 6.5 Test Design  
Implementation Status: Future

---

# Purpose

This document defines how the Reputation System should be tested before release.

The goal is to confirm that reputation is:

- stable
- abuse-resistant
- multi-server safe
- reversible
- accurate
- low-maintenance
- emotionally aligned with the Lantern identity

---

# Test Categories

```text
Command behavior
Cooldowns
Abuse prevention
Database integrity
Moderation tools
Profiles
Leaderboards
Notifications
Achievements
Multi-server behavior
Edge cases
```

---

# Core Command Tests

## /rep give succeeds

Given:

```text
Joshua gives Raven reputation with a valid reason.
```

Expected:

```text
event created
Raven receives +1 reputation
reason stored
giver stored
guild stored
success response shown
```

---

## /rep give fails for self

Given:

```text
Joshua gives reputation to Joshua.
```

Expected:

```text
command rejected
no event created
friendly error shown
```

---

## /rep give fails for bot

Given:

```text
Joshua gives reputation to Watcher.
```

Expected:

```text
command rejected
no event created
friendly error shown
```

---

## /rep give fails without reason

Given:

```text
reason is missing or too short
```

Expected:

```text
command rejected
no event created
reason requirement shown
```

---

# Cooldown Tests

## Global cooldown

Given:

```text
Joshua gives reputation once.
Joshua tries to give reputation again within 24 hours.
```

Expected:

```text
second attempt rejected
no second event created
remaining cooldown returned
```

---

## Same-recipient cooldown

Given:

```text
Joshua gives Raven reputation.
Joshua tries to give Raven reputation again within 7 days.
```

Expected:

```text
second attempt rejected
no second event created
same-recipient cooldown message shown
```

---

## Different recipient allowed after pair cooldown check

Given:

```text
Joshua gives Raven reputation.
Joshua waits until global cooldown expires.
Joshua gives Ashwalker reputation.
```

Expected:

```text
second reputation allowed
new event created
```

---

# Database Integrity Tests

## Event ledger stores all fields

Verify:

```text
guild_id
giver_discord_id
recipient_discord_id
amount
source
reason
created_at
revoked_at
revoked_by
revocation_reason
```

---

## Reputation total derives from active events

Given:

```text
+1 event
+1 event
+3 event
one event revoked
```

Expected:

```text
score excludes revoked event
```

---

## No hard deletion

Given:

```text
moderator removes reputation event
```

Expected:

```text
row remains
revoked_at populated
revoked_by populated
revocation_reason populated
```

---

# Moderation Tests

## /rep history

Expected:

```text
shows received reputation
shows given reputation
shows source
shows reason
shows timestamp
shows revoked status
```

---

## /rep remove

Given:

```text
moderator revokes valid event
```

Expected:

```text
event soft-revoked
score recalculated
history preserved
```

---

## /rep remove fails for invalid event

Expected:

```text
friendly error
no database change
```

---

## /rep award

Given:

```text
moderator awards +3 reputation
```

Expected:

```text
MOD_AWARD event created
amount stored
moderator stored as giver
reason required
```

---

# Abuse Prevention Tests

## Pair farming signal

Given:

```text
Joshua repeatedly gives Raven reputation over time.
Raven repeatedly gives Joshua reputation.
```

Expected future analytics:

```text
pair concentration detectable
no automatic punishment
```

---

## Reputation ring signal

Given:

```text
A gives B
B gives C
C gives A
```

Expected future analytics:

```text
ring detectable later
```

---

## Low-quality reason

Given:

```text
reason = "rep"
```

Expected:

```text
command rejected if under minimum length
```

---

## Excessive moderator award

Given:

```text
moderator attempts amount:100
```

Expected:

```text
command rejected
allowed range shown
```

---

# Profile Tests

## /rep profile self

Expected:

```text
current reputation shown
tier shown
given count shown
received count shown
unique givers shown
recent recognition shown
```

---

## /rep profile other user

Expected:

```text
same public-safe information shown
private moderation data hidden
```

---

# Leaderboard Tests

## /rep leaderboard

Expected:

```text
top 10 shown
revoked events excluded
bot users excluded if applicable
language remains non-competitive
```

Must avoid:

```text
winner
rank champion
overtook
```

---

# Notification Tests

## Reputation given notification

Expected:

```text
warm message
giver shown
recipient shown
reason shown
no competitive language
```

---

## Revocation notification

Expected:

```text
no public announcement
moderator-only/private handling
```

---

## Milestone notification

Given:

```text
Raven reaches 15 reputation.
```

Expected:

```text
Warm Flame milestone message triggered once
```

---

# Achievement Tests

## First recognition

Given:

```text
recipient receives first reputation
```

Expected:

```text
FIRST_RECOGNITION eligible
achievement not duplicated
```

---

## Unique giver achievement

Given:

```text
recipient receives reputation from 10 unique members
```

Expected:

```text
FRIEND_OF_TRAVELERS eligible
same giver repeats do not count
```

---

# Multi-Server Tests

## Reputation is guild-scoped

Given:

```text
Raven has 10 reputation in Guild A.
Raven has 0 reputation in Guild B.
```

Expected:

```text
Guild A profile shows 10
Guild B profile shows 0
```

---

## Cooldowns are guild-scoped

Given:

```text
Joshua gives reputation in Guild A.
Joshua gives reputation in Guild B.
```

Expected:

```text
Guild B action allowed unless intentionally configured otherwise
```

---

# Edge Case Tests

## Recipient leaves server

Expected:

```text
history remains
profile may show unavailable member gracefully
```

---

## Giver leaves server

Expected:

```text
event remains
history displays stored ID or unknown member
```

---

## User changes username

Expected:

```text
discord_id remains authoritative
display name updates dynamically
```

---

## Event revoked twice

Expected:

```text
second revocation rejected or treated as no-op
```

---

## Database failure during give

Expected:

```text
no partial reputation state
transaction rolls back
friendly error shown
```

---

# Load Tests

Initial expected scale:

```text
100 users
500 users
5,000 users
100,000 reputation events
```

Queries should remain fast for:

```text
profile lookup
leaderboard
history
cooldown check
```

---

# Manual QA Checklist

Before release:

```text
Test /rep give
Test /rep profile
Test /rep leaderboard
Test /rep history
Test /rep remove
Test cooldowns
Test revoked event exclusion
Test multi-server scoping
Test friendly error messages
Review notification tone
Review moderator workload
```

---

# Final Principle

The Reputation System should fail safely.

No duplicate awards.

No silent deletions.

No cross-server leakage.

No public shame.

No trust without history.
