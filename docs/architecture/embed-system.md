# Embed System

This document defines the visual standards used by The Zealot's Lantern.

---

# Purpose

Embeds provide the primary user interface for the bot.

Consistent embeds improve:

* Readability
* Professionalism
* User experience
* Long-term maintainability

---

# Design Philosophy

Embeds should feel:

* Warm
* Hopeful
* Encouraging
* Adventurous

The Watcher acts as a guide rather than an authority figure.

---

# Visual Identity

Primary colors:

* Lantern Gold
* Ember Orange
* Deep Charcoal
* Ash Gray
* Parchment Cream
* Relic Blue

Embeds should remain visually consistent with the Phase 5 visual identity.

---

# Tone

Messages should:

* Encourage participation.
* Celebrate achievements.
* Avoid harsh wording.
* Maintain a friendly atmosphere.

---

# Standard Layout

Typical embed structure:

```text
Title
Description

Fields

Footer
Timestamp
```

---

# Success Messages

Examples:

* Level ups
* Achievements
* Quest completion
* Reward redemption

Success messages should feel celebratory.

---

# Error Messages

Error messages should:

* Explain the problem clearly.
* Suggest corrective action.
* Avoid blaming the user.

---

# Information Messages

Information embeds include:

* Profiles
* Shop displays
* Quest progress
* Statistics

These should prioritize clarity over decoration.

---

# Reusable Builders

Embed generation should eventually be centralized inside:

```text
src/utils/embeds/
```

This prevents visual drift across commands.

---

# Design Rule

Commands should avoid constructing large custom embeds independently.

Reusable builders should provide consistency and simplify maintenance.
