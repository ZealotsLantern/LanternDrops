# Reputation Notifications

## Status

Phase 6.5 Design Specification

Implementation Status: Future

---

# Purpose

Notifications shape how players emotionally experience the Reputation System.

Poor notifications can turn reputation into:

- a competition
- spam
- a popularity contest
- a source of pressure

Good notifications reinforce:

- gratitude
- kindness
- warmth
- community
- hope

The goal is to make recognition feel memorable rather than noisy.

---

# Core Philosophy

Reputation notifications should celebrate kindness.

They should never celebrate superiority.

Good feeling:

> Someone appreciated my help.

Bad feeling:

> I am climbing the rankings.

---

# Notification Hierarchy

Not every reputation event deserves the same visibility.

Notifications should exist in three levels:

```text
Private
Public
Milestone
```

---

# Private Notifications

Default priority:

High.

Purpose:

Inform the recipient.

Private notifications reduce spam and avoid public pressure.

---

Example:

```text
🏮 Someone recognized your kindness.

Joshua wrote:

"Helped explain the quest board."

+1 Reputation

Current Reputation: 12
Tier: Warm Flame
```

---

Private delivery options:

```text
DM
Profile Inbox
Future Mail System
```

---

# Public Notifications

Purpose:

Celebrate kindness.

Public announcements should be optional.

---

Guild Setting:

```text
rep_announcements_enabled
```

Default:

```text
true
```

---

Example:

```text
🌟 A Lantern grows brighter.

Joshua recognized Raven.

"Helped organize movie night."

Raven gains +1 Reputation.
```

---

Tone should feel:

```text
warm
hopeful
grateful
```

Never:

```text
competitive
victorious
powerful
```

---

# Milestone Notifications

Milestones deserve more ceremony.

Examples:

```text
5 Reputation
15 Reputation
30 Reputation
60 Reputation
100 Reputation
```

---

Example:

```text
🔥 A Lantern burns brighter.

Raven has become a Warm Flame.

Their kindness continues to strengthen the campfire.
```

---

Milestones should feel rare.

They are memories.

Not achievements to grind.

---

# Tier Messages

---

## New Ember

```text
Every campfire begins with a spark.
```

---

## Kindling Hand

```text
A helping hand keeps the flames alive.
```

---

## Warm Flame

```text
Their presence brings comfort to others.
```

---

## Trusted Lantern

```text
Travelers know they can rely upon this light.
```

---

## Hearthkeeper

```text
Guardians of warmth and fellowship.
```

---

## Beacon of the Campfire

```text
Their kindness guides others home.
```

---

## Eternal Flame

```text
A light remembered by generations.
```

---

# Frequency Rules

Notifications should remain uncommon.

Receiving reputation should feel special.

Not routine.

---

# Rate Limiting

If multiple reputation events occur close together:

Good:

```text
1 notification
```

Bad:

```text
5 notifications in 5 minutes
```

Future batching example:

```text
🏮 Several Lanterns recognized your kindness today.

3 members offered thanks.

Current Reputation: 24
```

---

# Announcement Channel

Future guild setting:

```text
rep_announcement_channel_id
```

Purpose:

Keep recognition in one place.

Avoid flooding general chat.

---

# Moderator Notifications

Moderator actions should remain private.

Never publicly announce:

```text
rep removals
appeals
investigations
abuse flags
```

Good:

```text
quiet correction
```

Bad:

```text
public shame
```

---

# Leaderboard Notifications

Avoid:

```text
Joshua reached rank #1.
```

Avoid:

```text
Raven has overtaken Ashwalker.
```

Avoid:

```text
Top reputation player.
```

These create unhealthy competition.

---

# Milestone Leaderboard Posts

Acceptable:

```text
🔥 Raven has become a Hearthkeeper.

Many travelers have been warmed by their kindness.
```

Notice:

No numbers.

No ranking.

No comparison.

---

# Achievement Notifications

Future examples:

---

FIRST_REP_RECEIVED

```text
🏮 First Recognition

Someone has taken notice of your kindness.
```

---

HELPING_HAND

```text
🤝 Helping Hand

Reach 5 Reputation.
```

---

TRUSTED_FLAME

```text
🔥 Trusted Flame

Reach 25 Reputation.
```

---

COMMUNITY_PILLAR

```text
🏮 Community Pillar

Reach 100 Reputation.
```

---

# Event Recognition

Future event hosts may trigger:

```text
🌟 Community Appreciation

Raven organized tonight's movie night.

Thank you for bringing travelers together.
```

These messages celebrate actions.

Not status.

---

# Mentor Recognition

Future:

```text
🏮 A Guiding Light

Ashwalker helped welcome new travelers.
```

---

# Seasonal Recognition

Examples:

---

Winter Festival

```text
❄️ Hearthkeeper of Winter

Thank you for bringing warmth during the cold months.
```

---

Lantern Festival

```text
🏮 Lantern Festival Honoree

Your kindness has brightened the road for many.
```

---

# NPC Messages

Future NPC interactions may include:

---

Warm Flame

```text
"I've heard your name spoken kindly."
```

---

Trusted Lantern

```text
"Travelers often speak well of you."
```

---

Beacon of the Campfire

```text
"Even distant roads carry stories of your kindness."
```

---

# Legacy Recognition

Future retired veterans might receive:

```text
🌙 The Lantern Remembers

Though your journeys have taken you elsewhere,
your light remains part of this campfire.
```

---

# Notification Settings

Future user preferences:

```text
rep_dm_notifications
rep_public_notifications
rep_milestone_notifications
```

Default:

```text
enabled
```

Allow users to reduce noise.

---

# Anti-Spam Rules

Avoid:

```text
daily reminders
streak systems
rank change alerts
leaderboard announcements
```

These systems encourage obsession.

---

# Emotional Goal

Users should feel:

```text
appreciated
welcomed
remembered
valued
```

They should never feel:

```text
pressured
ranked
excluded
judged
```

---

# Final Principle

Recognition should feel like sitting beside a warm campfire.

Not standing on a podium.

The Lantern shines brightest when gratitude is shared quietly and sincerely.
