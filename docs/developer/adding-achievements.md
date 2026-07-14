# Adding Achievements

This document describes the standards for creating new achievements.

---

# Purpose

Achievements provide milestones and recognition for members.

Achievements should encourage:

* Participation
* Consistency
* Community interaction

Achievements should not encourage:

* Spam
* AFK behavior
* Exploits

---

# Standard Structure

An achievement should define:

* Code
* Name
* Description
* Category
* Difficulty
* Reward XP
* Reward Lumens

Example:

```text
VOICE_INITIATE
```

Name:

```text
Campfire Companion
```

Description:

```text
Spend 1 minute in voice.
```

---

# Categories

Current categories:

* COMMUNITY
* VOICE
* SUPPORT

Future categories:

* EVENTS
* TWITCH
* PATREON
* SEASONAL
* EXTERNAL

---

# Difficulty Tiers

Available rarities:

* Common
* Uncommon
* Rare
* Epic
* Legendary

Higher rarities should represent meaningful accomplishments.

---

# Reward Philosophy

Achievements may grant:

* XP
* Lumens
* Titles
* Cosmetic rewards

Not every achievement must provide material rewards.

Recognition itself is valuable.

---

# Naming Rules

Achievement codes should follow:

```text
CATEGORY_NUMBER
```

Examples:

```text
VOICE_001
COMMUNITY_005
SUPPORT_002
```

Codes should remain stable after release.

---

# Design Philosophy

Good achievements reward:

* Time
* Participation
* Social interaction

Avoid achievements that reward:

* Spam
* AFK farming
* Excessive grinding

---

# Related Systems

* XP System
* Economy
* Quest Engine
* Reputation System (future)
