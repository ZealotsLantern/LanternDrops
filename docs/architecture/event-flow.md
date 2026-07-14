# Event Flow

This document explains how information moves through The Zealot's Lantern bot.

---

# Purpose

The event flow helps explain how Discord activity becomes XP, Lumens, achievements, quests, and notifications.

---

# Standard Flow

```text
Discord Event
↓
Event Handler
↓
Service or Module
↓
Database
↓
Notification or Reply
```

---

# Example: Message XP

```text
User sends a message
↓
Message event is detected
↓
XP service checks cooldown
↓
XP and Lumens are awarded
↓
Level-up check runs
↓
Achievement or notification may be sent
```

---

# Example: Voice XP

```text
User joins voice
↓
Voice state update is detected
↓
Voice eligibility is checked
↓
Eligible time is tracked
↓
XP and Lumens are awarded over time
↓
Voice achievements and quests may progress
```

---

# Example: Slash Command

```text
User runs a command
↓
Interaction handler receives command
↓
Command file executes
↓
Command calls service or database function
↓
Bot replies to user
```

---

# Design Rule

Handlers should coordinate work.

Services and modules should contain business logic.

Database files should handle database access.

This keeps the bot easier to debug, test, and expand.
