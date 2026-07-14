# Reputation Notification Architecture

## Status

Phase 6.5 Developer Design

Implementation Status: Future

---

# Purpose

The Reputation System should never communicate directly with Discord.

Its responsibility is trust.

Not embeds.

Not channels.

Not messages.

Separating notifications from reputation logic improves:

- maintainability
- testing
- scalability
- future integrations
- multi-server support

---

# Philosophy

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

The Reputation System should publish events.

Other systems decide how to present them.

---

# Architecture

```text
Commands

↓

ReputationService

↓

Notification Hooks

↓

NotificationService

↓

Discord
```

Future:

```text
Discord

DM

Mail System

Website

Mobile App

NPC Dialogue
```

---

# Event-Based Design

Reputation should emit events.

Examples:

```text
REPUTATION_GIVEN

REPUTATION_REVOKED

REPUTATION_MILESTONE

REPUTATION_ACHIEVEMENT

REPUTATION_MOD_AWARD
```

These events become inputs for the Notification Service.

---

# Example Flow

Joshua gives Raven reputation.

---

Step 1

```text
ReputationService
```

Creates event.

---

Step 2

Publishes:

```text
REPUTATION_GIVEN
```

Payload:

```text
guildId

giverId

recipientId

reason

amount

eventId
```

---

Step 3

NotificationService receives event.

---

Step 4

DiscordNotificationProvider builds embed.

---

Step 5

Message sent.

---

# Notification Providers

Phase 1:

```text
DiscordNotificationProvider
```

Future:

```text
DMNotificationProvider

MailNotificationProvider

WebsiteNotificationProvider

NPCNotificationProvider
```

The Reputation System should not know which providers exist.

---

# Notification Types

## Reputation Given

Event:

```text
REPUTATION_GIVEN
```

Message:

```text
🌟 A Lantern grows brighter.

Joshua recognized Raven.

"Helped explain quests."

Raven gains +1 Reputation.
```

---

## Milestone

Event:

```text
REPUTATION_MILESTONE
```

Example:

```text
🔥 A Lantern burns brighter.

Raven has become a Warm Flame.

Their presence brings comfort to others.
```

---

## Moderator Award

Event:

```text
REPUTATION_MOD_AWARD
```

May be public or private.

Guild configurable.

---

## Reputation Revoked

Event:

```text
REPUTATION_REVOKED
```

Default:

Private only.

No public announcements.

Avoid shame.

---

## Achievement

Event:

```text
REPUTATION_ACHIEVEMENT
```

Forwarded to:

```text
AchievementService
```

Which handles presentation.

---

# Guild Settings

Future settings:

```text
rep_announcements_enabled

rep_announcement_channel_id

rep_dm_notifications

rep_milestone_notifications
```

NotificationService should respect settings.

Not ReputationService.

---

# Embed Builders

Keep embed generation isolated.

Good:

```text
ReputationEmbedFactory
```

Functions:

```text
buildGivenEmbed()

buildMilestoneEmbed()

buildHistoryEmbed()
```

---

Avoid:

```text
new EmbedBuilder()
```

inside services.

---

# Queue Support

Future possibility.

Instead of:

```text
send immediately
```

Use:

```text
queue notification
```

Benefits:

```text
rate limiting

batching

retry support
```

---

# Notification Failures

Important:

Notification failure must NOT fail reputation.

Good:

```text
reputation succeeds

notification fails

retry later
```

Bad:

```text
notification fails

reputation rollback
```

Trust is more important than messages.

---

# Batching

Future:

Three members recognize Raven.

Instead of:

```text
3 messages
```

Use:

```text
🏮 Several Lanterns recognized your kindness today.

3 members offered thanks.
```

Reduces spam.

---

# Future Mail System

Notifications may eventually become:

```text
letters

campfire messages

NPC correspondence
```

The architecture should support this naturally.

---

# NPC Notifications

Future NPCs might respond to:

```text
REPUTATION_MILESTONE
```

Example:

```text
"I've heard your name spoken kindly."
```

No changes required to ReputationService.

---

# Seasonal Notifications

Future events:

```text
Lantern Festival

Winter Hearth

Spring Gathering
```

Can subscribe to:

```text
REPUTATION_MILESTONE
```

Without changing the core system.

---

# Testing

Notification architecture should test:

```text
provider failures

disabled announcements

missing channels

DM failures

batching behavior
```

Reputation must remain stable.

---

# Design Rule

Reputation creates meaning.

Notification creates presentation.

These responsibilities should never become intertwined.

---

# Final Principle

Trust should survive silence.

Even if every notification disappears,

the reputation event should remain.
