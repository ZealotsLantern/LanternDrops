# Quest Engine

This document describes the quest framework used by The Zealot's Lantern.

---

# Purpose

The quest system provides short-term goals that encourage participation and community interaction.

Quests provide:

* Direction
* Progression goals
* XP rewards
* Lumens rewards
* Long-term engagement

---

# Quest Categories

Current categories include:

* COMMUNITY
* VOICE
* SUPPORT

Future categories may include:

* EVENTS
* TWITCH
* PATREON
* SEASONAL
* EXTERNAL

---

# Structure

Each quest contains:

* Unique code
* Name
* Description
* Category
* Difficulty
* Target amount
* XP reward
* Lumens reward

Example:

```text
VOICE_001
Campfire Companion
Spend 30 minutes in voice.
```

---

# Progress Tracking

Progress is stored in:

```text
user_quest_progress
```

Tracked values include:

* Guild ID
* Discord ID
* Quest code
* Current progress
* Completion state
* Completion timestamp

---

# Completion

When the target amount is reached:

1. The quest is marked complete.
2. Rewards are granted.
3. Completion is recorded.
4. Notifications may be sent.

---

# Design Philosophy

Quests should reward:

* Participation
* Social activity
* Consistency

Quests should avoid rewarding:

* Spam
* AFK behavior
* Exploits

---

# Future Expansion

Possible additions:

* Daily quests
* Weekly quests
* Seasonal quests
* Event quests
* Twitch quests
* Patreon quests

---

# Related Systems

* XP System
* Economy System
* Achievement System
* Reputation System (future)


