# Reputation Event Architecture

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

The Reputation System should communicate with the rest of the Lantern through events.

Reputation should not directly control:

- achievements
- notifications
- analytics
- NPCs
- legacy systems

Instead, it should publish events.

Other systems decide what to do with them.

---

# Philosophy

Good:

```text
ReputationService

↓

Domain Events

↓

Subscribers
```

Bad:

```text
ReputationService

↓

AchievementService

↓

NotificationService

↓

AnalyticsService

↓

NPCService
```

Too much coupling creates maintenance problems.

---

# Architecture

```text
Commands

↓

ReputationService

↓

Domain Events

↓

AchievementService

NotificationService

AnalyticsService

NPCService

LegacyService
```

The Reputation System owns trust.

Everything else listens.

---

# Core Events

Phase 1:

```text
REPUTATION_GIVEN

REPUTATION_RECEIVED

REPUTATION_TOTAL_CHANGED

REPUTATION_REVOKED
```

---

Future:

```text
REPUTATION_MILESTONE

UNIQUE_GIVER_COUNT_CHANGED

UNIQUE_RECIPIENT_COUNT_CHANGED

COMMUNITY_PILLAR_REACHED

LEGACY_STATUS_CHANGED
```

---

# REPUTATION_GIVEN

Purpose:

Tracks generosity.

Payload:

```ts
{
    guildId,
    giverId,
    recipientId,
    amount,
    reason,
    eventId
}
```

Consumers:

```text
AchievementService

AnalyticsService
```

---

# REPUTATION_RECEIVED

Purpose:

Tracks appreciation.

Payload:

```ts
{
    guildId,
    recipientId,
    newReputation,
    uniqueGivers,
    eventId
}
```

Consumers:

```text
AchievementService

NotificationService
```

---

# REPUTATION_TOTAL_CHANGED

Purpose:

General milestone checks.

Payload:

```ts
{
    guildId,
    discordId,
    oldValue,
    newValue
}
```

Consumers:

```text
AchievementService

NPCService

LegacyService
```

---

# REPUTATION_REVOKED

Purpose:

Maintain consistency.

Payload:

```ts
{
    guildId,
    eventId,
    moderatorId,
    reason
}
```

Default consumers:

```text
AnalyticsService
```

Avoid public announcements.

---

# Future Milestone Event

```text
REPUTATION_MILESTONE
```

Payload:

```ts
{
    guildId,
    discordId,
    milestone,
    tier
}
```

Consumers:

```text
NotificationService

NPCService

SeasonalEvents
```

---

# Event Bus

Simple implementation:

```text
publish()

subscribe()
```

Future:

```text
queue

retry

dead-letter handling
```

No need to overbuild initially.

---

# Ordering

Important:

```text
Database transaction commits first.

Events publish second.
```

Never publish before data is durable.

---

Good:

```text
commit

publish event
```

Bad:

```text
publish

transaction fails
```

---

# Failure Philosophy

Consumer failures should not break reputation.

Example:

```text
AchievementService crashes.
```

Expected:

```text
Reputation succeeds.

Achievement retry later.
```

Trust is more important than side effects.

---

# Event Naming

Use past tense.

Good:

```text
REPUTATION_GIVEN

REPUTATION_REVOKED
```

Avoid:

```text
GIVE_REPUTATION

DO_REPUTATION
```

Events describe things that already happened.

---

# Event Idempotency

Consumers should tolerate duplicates.

Receiving:

```text
REPUTATION_RECEIVED
```

twice should not produce:

```text
duplicate achievements
duplicate notifications
```

---

# Future Subscribers

Possible systems:

```text
MentorService

GuildService

HousingService

MailService

StoryEngine

SeasonalEvents

LegacyService
```

None should require changes to ReputationService.

---

# Final Principle

Trust should create ripples.

The Reputation System drops the stone.

The rest of the world reacts.
