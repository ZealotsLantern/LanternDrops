# Database Architecture

This document describes the primary database tables used by The Zealot's Lantern.

---

# Purpose

The database stores persistent information required for progression, rewards, achievements, and future systems.

Design goals:

* Stability
* Multi-server support
* Long-term maintainability
* Least-privilege access

Schema changes should be performed through migrations or manual administration rather than by the running bot.

---

# users

Purpose:

Stores progression information for individual members.

Typical information includes:

* Guild ID
* Discord ID
* XP
* Level
* Lumens
* Current title

This table forms the foundation of the progression system.

---

# guild_settings

Purpose:

Stores server-specific configuration.

Examples:

* Server settings
* Future customization options

This table allows the bot to support multiple communities.

---

# level_titles

Purpose:

Maps level milestones to titles.

Titles are automatically assigned during level-up checks.

---

# user_achievements

Purpose:

Stores earned achievements.

Typical information includes:

* Guild ID
* Discord ID
* Achievement code
* Award timestamp

Achievements are tracked independently from user progression.

---

# user_quest_progress

Purpose:

Tracks quest progress.

Typical information includes:

* Guild ID
* Discord ID
* Quest code
* Current progress
* Completion state
* Completion timestamp

---

# voice_sessions

Purpose:

Tracks participation in voice channels.

Typical information includes:

* Session state
* Eligible duration
* Rewarded duration

This table supports voice XP and anti-AFK protections.

---

# Relationships

User-related tables are connected through:

* Guild ID
* Discord ID

This structure supports:

* Multi-server capability
* Independent communities
* Future expansion

---

# Design Philosophy

The running bot should normally have permission to:

* SELECT
* INSERT
* UPDATE
* DELETE

The bot should not modify table structures.

Schema changes should be handled separately through migrations or manual administration.

---

# Future Tables

Future systems may introduce additional tables for:

* Reputation
* Twitch integration
* Patreon integration
* Seasonal events
* Analytics
* Relics

These systems should follow the same design principles used by the existing database.
