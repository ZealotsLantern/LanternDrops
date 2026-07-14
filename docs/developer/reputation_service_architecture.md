# Reputation Service Architecture

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

The Reputation Service is responsible for managing trust within a guild.

Its responsibilities include:

- awarding reputation
- revoking reputation
- profile retrieval
- leaderboards
- statistics
- cooldown validation
- achievement hooks
- notification hooks
- future analytics support

The service should be small, modular, and easy to maintain.

---

# Design Philosophy

Reputation should be event-driven.

The source of truth is:

```text
reputation_events
```

Not:

```text
user_reputation
```

Cached totals are performance optimizations.

The ledger always wins.

---

# Responsibilities

The Reputation Service should:

✓ create reputation events

✓ validate cooldowns

✓ prevent abuse

✓ calculate totals

✓ expose profile information

✓ expose leaderboards

✓ revoke events

✓ trigger achievements

✓ trigger notifications

✓ update statistics caches

---

The service should NOT:

✗ send Discord embeds directly

✗ modify XP

✗ modify Lumens

✗ contain SQL everywhere

✗ contain command logic

✗ know about Discord channels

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

# Components

```text
ReputationService

ReputationRepository

ReputationStatsRepository

ReputationCooldownRepository

ReputationAnalyticsService

ReputationNotificationService

ReputationAchievementService
```

Not all components need to exist immediately.

---

# Core Functions

## giveReputation()

Purpose:

Normal member reputation.

Example:

```ts
giveReputation(
    guildId,
    giverId,
    recipientId,
    reason
)
```

Returns:

```ts
success
eventId
newReputation
```

---

Responsibilities:

```text
validate self-give
validate bot target
validate cooldown
create event
update cache
trigger hooks
```

---

# awardReputation()

Purpose:

Moderator awards.

Example:

```ts
awardReputation(
    guildId,
    moderatorId,
    recipientId,
    amount,
    reason
)
```

---

Responsibilities:

```text
permission checks
create event
update cache
trigger hooks
```

---

# revokeReputation()

Purpose:

Soft-remove event.

Example:

```ts
revokeReputation(
    eventId,
    moderatorId,
    reason
)
```

---

Responsibilities:

```text
mark revoked
update cache
log action
```

Never delete rows.

---

# getProfile()

Purpose:

Display reputation information.

Returns:

```ts
currentReputation
tier
totalGiven
totalReceived
uniqueGivers
uniqueRecipients
recentRecognitions
```

---

# getLeaderboard()

Purpose:

Return top members.

Should support:

```text
top 10
top 25
pagination later
```

---

# getHistory()

Purpose:

Moderator history.

Returns:

```text
source
giver
recipient
reason
date
revoked status
```

---

# Cooldown Validation

Function:

```ts
canGiveReputation()
```

Checks:

```text
24-hour cooldown

7-day same-recipient cooldown
```

Returns:

```ts
allowed
remaining time
```

---

# Tier Calculation

Function:

```ts
getTier()
```

Input:

```text
current reputation
```

Output:

```text
New Ember

Kindling Hand

Warm Flame

Trusted Lantern

Hearthkeeper

Beacon of the Campfire

Eternal Flame
```

---

# Statistics

Function:

```ts
getStats()
```

Returns:

```text
totalGiven

totalReceived

uniqueGivers

uniqueRecipients

firstReceivedAt

lastReceivedAt
```

---

# Achievement Hooks

Future:

```ts
checkReputationAchievements()
```

Examples:

```text
FIRST_RECOGNITION

HELPING_HAND

COMMUNITY_PILLAR
```

The Reputation Service should notify:

```text
AchievementService
```

Not award achievements itself.

---

# Notification Hooks

Future:

```ts
notifyReputationGiven()

notifyTierMilestone()
```

The Reputation Service should publish events.

Not build embeds.

---

Good:

```text
ReputationService
↓
NotificationService
↓
Discord
```

Bad:

```text
ReputationService
↓
Discord embed
```

Keep concerns separated.

---

# Analytics Hooks

Future:

```ts
updatePairMetrics()

updateUniqueCounts()

detectSuspiciousGrowth()
```

These should remain optional.

---

# Repository Layer

The service should never contain large SQL queries.

Instead:

```text
ReputationRepository
```

Handles:

```text
insertEvent()

revokeEvent()

getHistory()

getLeaderboard()

getProfile()
```

---

# Transactions

When giving reputation:

The following should occur together:

1.

Insert event.

2.

Update stats cache.

3.

Trigger achievement checks.

4.

Queue notifications.

---

Failure should rollback everything.

Atomic operations prevent corruption.

---

# Caching

Future cache table:

```text
user_reputation_stats
```

Purpose:

Performance.

Not authority.

---

Rule:

If cache disagrees with ledger:

Ledger wins.

---

# Multi-Server Support

Every function requires:

```ts
guildId
```

Never assume:

```text
single server
```

The Reputation System must remain portable.

---

# Future Expansion Points

Possible additions:

```text
MentorService

GuildService

NPCService

LanternCouncilService

LegacyService
```

These systems may read reputation.

They should not control reputation.

---

# Error Philosophy

Errors should be friendly.

Example:

```text
🏮 You recently recognized this Lantern.

Spread warmth throughout the campfire before returning.
```

Avoid:

```text
ERROR 304
PAIR_COOLDOWN_ACTIVE
```

User messages should feel human.

---

# Final Principle

The Reputation Service should own trust.

Everything else should merely listen.
