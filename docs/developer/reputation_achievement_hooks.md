# Reputation Achievement Hooks

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

The Reputation System should not award achievements directly.

Its responsibility is trust.

Achievement ownership belongs to:

```text
AchievementService
```

The Reputation System should only expose events and information.

This separation improves:

- maintainability
- testability
- future expansion
- system independence

---

# Philosophy

Good:

```text
ReputationService

↓

Achievement Hooks

↓

AchievementService
```

Bad:

```text
ReputationService

↓

awardAchievement()
```

The Reputation System should never know:

- achievement IDs
- embed styles
- rewards
- notifications

It should only publish events.

---

# Event Architecture

Reputation emits:

```text
REPUTATION_GIVEN

REPUTATION_RECEIVED

REPUTATION_TOTAL_CHANGED

REPUTATION_MILESTONE

UNIQUE_GIVER_COUNT_CHANGED

UNIQUE_RECIPIENT_COUNT_CHANGED
```

AchievementService subscribes to these events.

---

# Example Flow

Joshua gives Raven reputation.

---

ReputationService

Creates event.

Updates stats.

Publishes:

```text
REPUTATION_RECEIVED
```

Payload:

```text
guildId

recipientId

newReputation

uniqueGivers

eventId
```

---

AchievementService receives event.

Checks requirements.

Awards eligible achievements.

---

NotificationService displays them.

---

# Recognition Achievements

Triggered by:

```text
REPUTATION_TOTAL_CHANGED
```

Examples:

---

FIRST_RECOGNITION

Requirement:

```text
1 reputation
```

---

HELPING_HAND

Requirement:

```text
5 reputation
```

---

WARM_FLAME

Requirement:

```text
15 reputation
```

---

TRUSTED_LANTERN

Requirement:

```text
30 reputation
```

---

HEARTHKEEPER

Requirement:

```text
60 reputation
```

---

BEACON_OF_THE_CAMPFIRE

Requirement:

```text
100 reputation
```

---

ETERNAL_FLAME

Requirement:

```text
200 reputation
```

---

# Giving Achievements

Triggered by:

```text
REPUTATION_GIVEN
```

Examples:

---

OPEN_HAND

Requirement:

```text
Give reputation once.
```

---

THANKFUL_SPIRIT

Requirement:

```text
Give reputation 10 times.
```

---

GENEROUS_SOUL

Requirement:

```text
Give reputation 50 times.
```

---

LANTERN_BEARER

Requirement:

```text
Give reputation 100 times.
```

---

# Unique Giver Achievements

Triggered by:

```text
UNIQUE_GIVER_COUNT_CHANGED
```

Examples:

---

FRIEND_OF_TRAVELERS

Requirement:

```text
10 unique givers
```

---

KNOWN_BY_MANY

Requirement:

```text
25 unique givers
```

---

COMMUNITY_PILLAR

Requirement:

```text
50 unique givers
```

---

BELOVED_HEARTH

Requirement:

```text
100 unique givers
```

---

# Unique Recipient Achievements

Triggered by:

```text
UNIQUE_RECIPIENT_COUNT_CHANGED
```

Examples:

---

OPEN_HEART

Requirement:

```text
Recognize 10 unique members.
```

---

TRAVELING_FLAME

Requirement:

```text
Recognize 25 unique members.
```

---

VOICE_OF_KINDNESS

Requirement:

```text
Recognize 50 unique members.
```

---

KEEPER_OF_MANY_LIGHTS

Requirement:

```text
Recognize 100 unique members.
```

---

# Milestone Events

Milestones should emit:

```text
REPUTATION_MILESTONE
```

Examples:

```text
5

15

30

60

100

200
```

Consumers:

```text
NotificationService

NPCService

SeasonalEvents

LegacyService
```

No direct coupling.

---

# Future Mentor Hooks

Potential event:

```text
MENTOR_SESSION_COMPLETED
```

Combined with:

```text
minimum reputation
```

Achievements:

```text
WAYFINDER

GUIDE_OF_THE_ROAD

KEEPER_OF_THE_FLAME
```

---

# Event Host Hooks

Future events:

```text
COMMUNITY_EVENT_HOSTED
```

Combined with:

```text
reputation requirements
```

Achievements:

```text
STORYKEEPER

FESTIVAL_HOST

CAMPFIRE_COMPANION
```

---

# Legacy Hooks

Future:

```text
YEARS_OF_SERVICE
```

Achievements:

```text
OLD_FLAME

GUIDING_LIGHT

THE_LANTERN_REMEMBERS
```

---

# Idempotency

AchievementService must safely handle duplicate events.

Good:

```text
event received twice

achievement awarded once
```

Bad:

```text
duplicate achievement rows
```

---

# Failure Handling

Achievement failure must NOT fail reputation.

Good:

```text
reputation succeeds

achievement check fails

retry later
```

Bad:

```text
achievement failure

reputation rollback
```

Trust matters more than badges.

---

# Future Event Bus

Possible architecture:

```text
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

This allows unlimited expansion.

---

# Testing

Verify:

```text
duplicate events

multiple achievements

milestone crossings

unique giver thresholds

failure recovery
```

Achievements should remain deterministic.

---

# Design Rule

Reputation owns trust.

Achievements own memories.

Neither should own the other.

---

# Final Principle

A Lantern should be remembered for kindness.

Achievements simply mark the moments when that kindness was noticed.
