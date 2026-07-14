# Reputation Commands

## Status

Phase 6.5 Design Specification

Implementation Status: Not yet implemented

---

# Philosophy

Reputation commands should feel warm, simple, and encouraging.

The system should reinforce gratitude rather than competition.

Language throughout the system should reflect the identity of The Zealot's Lantern.

Users are recognized for strengthening the campfire.

---

# Member Commands

## /rep give

Purpose:

Allow a member to recognize another member for a positive contribution.

---

### Syntax

```text
/rep give user:<member> reason:<text>
```

Example:

```text
/rep give user:@Raven
reason:"Helped me understand quests."
```

---

# Requirements

The command should fail if:

```text
user == self
user == bot
global cooldown active
same-recipient cooldown active
reason missing
```

---

# Reward Value

Default:

```text
+1 Reputation
```

This should be configurable later.

---

# Cooldowns

Global cooldown:

```text
24 hours
```

Same-recipient cooldown:

```text
7 days
```

Purpose:

Prevent reputation trading.

---

# Successful Response

```text
🌟 A Lantern grows brighter.

Joshua recognized Raven.

"Helped explain quests."

Raven gains +1 Reputation.
```

---

# Self-Give Attempt

```text
🏮 You cannot recognize yourself.

Kindness shared with others keeps the campfire burning.
```

---

# Bot Attempt

```text
🏮 Constructs do not require reputation.
```

---

# Global Cooldown

```text
🏮 Your gratitude has already been shared today.

You may recognize another Lantern tomorrow.
```

---

# Same Recipient Cooldown

```text
🏮 You recently recognized this Lantern.

Spread warmth throughout the campfire before returning.
```

---

# /rep profile

Purpose:

View reputation information.

---

## Syntax

```text
/rep profile
```

or

```text
/rep profile user:@member
```

---

# Information Displayed

```text
Current Reputation

Current Tier

Total Given

Total Received

Recent Recognition
```

---

# Example

```text
🏮 Raven's Reputation

Reputation: 18

Tier:
Warm Flame

Recognized for strengthening the campfire.

Given:
7

Received:
18

Recent Recognition:

"Hosted movie night."
```

---

# Tier Calculation

Current recommendations:

```text
0    New Ember

5    Kindling Hand

15   Warm Flame

30   Trusted Lantern

60   Hearthkeeper

100  Beacon of the Campfire
```

These values should eventually become guild configurable.

---

# /rep leaderboard

Purpose:

Display trusted members.

---

# Syntax

```text
/rep leaderboard
```

---

# Display Size

Default:

```text
Top 10
```

---

# Example

```text
🏮 Lanterns of Trust

Members recognized for strengthening the campfire.

1. Raven
30 Reputation

2. Ashwalker
27 Reputation

3. Joshua
24 Reputation
```

---

# Design Rule

Do not emphasize rank numbers.

Emphasize:

```text
recognition
community
gratitude
```

Avoid:

```text
competition
victory
power
```

---

# Moderator Commands

## /rep history

Purpose:

Review reputation events.

Permission gated.

---

# Syntax

```text
/rep history user:@member
```

---

# Example

```text
Event #182

+1 MEMBER_GIVE

From Joshua

"Helped organize event."

2 days ago

--------------------------------

Event #176

+3 MOD_AWARD

"Hosted tournament."

5 days ago
```

---

## /rep remove

Purpose:

Revoke an event.

Permission gated.

---

# Syntax

```text
/rep remove event_id:<id>
reason:<text>
```

---

# Example

```text
/rep remove event_id:182

reason:"Reputation farming."
```

---

# Action

Should:

```text
mark event revoked
record moderator
record reason
preserve history
```

Never delete rows.

---

## /rep award

Purpose:

Reward exceptional contributions.

Permission gated.

---

# Syntax

```text
/rep award user:@member
amount:3
reason:"Organized community tournament."
```

---

# Restrictions

Reason required.

Amount should remain small.

Recommended:

```text
1–5
```

Avoid:

```text
50
100
1000
```

Large jumps undermine trust.

---

# Future Commands

Reserved:

```text
/rep adjust
/rep suspicious
/rep stats
/rep appeal
/rep export
```

Not Phase 1.

---

# Notifications

## Public Recognition

Optional setting:

```text
guild_settings.rep_announcements_enabled
```

Default:

```text
true
```

---

### Example

```text
🌟 A Lantern grows brighter.

Joshua recognized Raven.

"Helped me understand the quest board."

Raven gains +1 Reputation.
```

---

# Privacy Considerations

Never publicly display:

```text
who lost reputation
moderator actions
appeals
removed events
```

These should remain private.

---

# Interaction With Other Systems

## XP

No XP awarded.

---

## Lumens

No Lumens awarded.

---

## Achievements

Future examples:

```text
FIRST_REP_RECEIVED

HELPING_HAND

TRUSTED_FLAME

COMMUNITY_PILLAR
```

---

## Quests

Safe:

```text
Give reputation once.
```

Unsafe:

```text
Receive reputation five times today.
```

Receiving reputation should not become farmable.

---

# Future Expansion

Potential future systems:

```text
Mentorship
Guides
Community events
Lantern Council
Trusted Member roles
NPC interactions
Guild systems
```

These systems may reference reputation.

Reputation itself should remain independent.

---

# Final Principle

Reputation is not power.

Reputation is trust.

Trust should be earned slowly, protected carefully, and never sold.
