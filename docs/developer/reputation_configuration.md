# Reputation Configuration

## Status

Phase 6.5 Engineering

Implementation Status: Future

---

# Purpose

The Reputation System should avoid hardcoded values whenever possible.

Communities evolve.

Configuration allows the system to adapt without rewriting code.

The goals are:

- flexibility
- maintainability
- multi-server support
- future expansion
- safer balancing

---

# Philosophy

Good:

```text
configuration
```

Bad:

```ts
if (cooldown === 86400)
```

Values change.

Architecture should not.

---

# Configuration Hierarchy

Priority:

```text
Guild Settings

↓

System Defaults

↓

Code Constants
```

Avoid hardcoded behavior.

---

# Core Reputation Settings

## Reputation Given Per Action

Default:

```text
1
```

Setting:

```text
rep_amount_per_give
```

Range:

```text
1–5
```

Recommended:

```text
1
```

---

## Global Cooldown

Default:

```text
24 hours
```

Setting:

```text
rep_global_cooldown_hours
```

Recommended range:

```text
12–48 hours
```

---

## Same Recipient Cooldown

Default:

```text
7 days
```

Setting:

```text
rep_pair_cooldown_days
```

Recommended range:

```text
3–14 days
```

---

## Minimum Reason Length

Default:

```text
10
```

Setting:

```text
rep_reason_min_length
```

---

## Maximum Reason Length

Default:

```text
200
```

Setting:

```text
rep_reason_max_length
```

---

# Notification Settings

## Public Announcements

Default:

```text
enabled
```

Setting:

```text
rep_announcements_enabled
```

---

## Milestone Notifications

Default:

```text
enabled
```

Setting:

```text
rep_milestones_enabled
```

---

## DM Notifications

Default:

```text
enabled
```

Setting:

```text
rep_dm_notifications_enabled
```

---

## Announcement Channel

Setting:

```text
rep_announcement_channel_id
```

Nullable.

---

# Leaderboard Settings

## Enabled

Default:

```text
true
```

Setting:

```text
rep_leaderboard_enabled
```

---

## Display Size

Default:

```text
10
```

Setting:

```text
rep_leaderboard_size
```

Recommended:

```text
5–25
```

---

# Moderator Settings

## Maximum Award Amount

Default:

```text
5
```

Setting:

```text
rep_max_mod_award
```

---

## Moderator Award Visibility

Values:

```text
PUBLIC

PRIVATE
```

Setting:

```text
rep_mod_award_visibility
```

Default:

```text
PRIVATE
```

---

# Tier Settings

Future:

Guilds may customize:

```text
tier names

tier thresholds

tier descriptions
```

Default tiers:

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

# Achievement Settings

Future:

```text
rep_achievements_enabled
```

Default:

```text
true
```

---

# Analytics Settings

Future:

```text
rep_analytics_enabled
```

Default:

```text
true
```

---

# Abuse Prevention Settings

Future:

## Minimum Account Age

Default:

```text
disabled
```

Setting:

```text
rep_min_account_age_days
```

---

## Minimum Server Membership

Default:

```text
disabled
```

Setting:

```text
rep_min_membership_days
```

---

## Minimum Message Count

Default:

```text
disabled
```

Setting:

```text
rep_min_message_count
```

---

# Future Mentor Settings

Examples:

```text
mentor_min_reputation

mentor_min_level
```

---

# Future Event Host Settings

Examples:

```text
event_host_min_reputation

event_host_min_level
```

---

# Seasonal Settings

Examples:

```text
rep_seasonal_titles_enabled

rep_special_events_enabled
```

---

# Configuration Storage

Preferred:

```text
guild_settings
```

Avoid:

```text
JSON files

environment variables

hardcoded constants
```

These settings belong to communities.

Not deployments.

---

# Safe Defaults

Every setting should have:

```text
default value
minimum value
maximum value
```

This prevents abuse and misconfiguration.

---

# Validation

Invalid values should:

```text
reject change

preserve previous value
```

Never allow:

```text
negative cooldowns

1000 reputation awards

zero-length reasons
```

---

# Future Admin Commands

Possible:

```text
/rep config

/rep settings

/rep defaults
```

Permission-gated.

---

# Multi-Server Rule

Settings are always:

```text
guild-specific
```

No global assumptions.

---

# Design Rule

Communities should configure behavior.

Developers should configure architecture.

---

# MMO Principle

Systems survive because they adapt.

Not because they were perfect on day one.

---

# Final Principle

Hardcoded values age.

Configuration evolves.

Trust should evolve with the community.
