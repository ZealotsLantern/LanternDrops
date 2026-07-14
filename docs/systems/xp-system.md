# XP System

This document describes how experience points and leveling work in The Zealot's Lantern.

---

# Purpose

The XP system rewards members for participating in the community and serves as the foundation for progression.

XP contributes to:

* Levels
* Titles
* Lumens rewards
* Achievements
* Quests
* Future systems

---

# Message XP

Members earn XP by sending messages.

Current settings:

* XP range: 10–20 XP
* Cooldown: 60 seconds

This prevents spam while rewarding consistent activity.

---

# Voice XP

Members earn XP while participating in voice channels.

Current settings:

* 2 XP per eligible minute
* 1 Lumen per eligible minute

Requirements:

* At least two human users in the channel.
* User is not deafened.
* User is not muted.
* Anti-AFK protections apply.

---

# Levels

Accumulated XP increases a user's level.

Level progression becomes harder over time.

Major milestone levels:

* Level 5
* Level 10
* Level 25
* Level 50
* Level 75
* Level 100

---

# Titles

Titles are awarded based on level progression.

Titles are stored in:

```text
level_titles
```

and are automatically assigned during level-up checks.

---

# Multi-Server Support

XP progression is tracked per guild.

This allows future support for multiple communities.

---

# Design Philosophy

The XP system should reward:

* Consistency
* Participation
* Social interaction

It should discourage:

* Spam
* AFK farming
* Automation

---

# Related Systems

* Lumens economy
* Achievements
* Quests
* Reputation (future)
* Seasonal events (future)
