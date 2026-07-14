# Admin Commands

This document describes administrator and testing commands used by The Zealot's Lantern.

---

# Purpose

Admin commands exist to:

* Test systems
* Verify rewards
* Debug progression
* Validate achievements
* Validate quests

These commands are intended for administrators and developers.

---

# Achievement Commands

## /test-achievement

Awards a specific achievement for testing purposes.

Used to verify:

* Notifications
* Rewards
* Database inserts

---

## /reset-achievement

Removes a previously awarded achievement.

Used for repeated testing.

---

# Progress Commands

## /test-level

Tests level-related functionality.

---

## /test-level-up

Tests level-up events and notifications.

---

## /test-progress

Tests quest and progression systems.

---

## /test-quest

Tests quest completion and reward logic.

---

# Security

These commands should:

* Be restricted to administrators.
* Never be available to normal users.
* Remain protected by permission checks.

---

# Future Improvements

Eventually, permission-gated roles should replace administrator permissions.

Authorized roles should be configurable rather than hardcoded.

---

# Related Systems

* XP System
* Quest Engine
* Achievement System
* Economy System
