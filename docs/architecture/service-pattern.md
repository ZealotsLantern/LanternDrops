# Service Pattern

This document describes how commands, handlers, modules, services, and database files should work together.

---

# Purpose

The service pattern keeps the bot maintainable as it grows.

The goal is to avoid placing too much logic inside commands or event handlers.

---

# Standard Flow

```text
Command or Event
↓
Handler
↓
Service or Module
↓
Database
↓
Reply or Notification
```

---

# Commands

Commands should handle:

* User input
* Validation
* Replies
* Simple error handling

Commands should not contain large amounts of business logic.

---

# Handlers

Handlers should coordinate Discord events.

Handlers should avoid:

* Complex calculations
* Direct database-heavy logic
* Duplicated behavior

---

# Modules and Services

Modules and services should contain business logic.

Examples:

* Awarding XP
* Checking level-ups
* Awarding achievements
* Updating quest progress
* Processing rewards

If logic is reused by more than one command or event, it belongs in a service or module.

---

# Database Files

Database files should handle persistence.

They should know how to:

* Read records
* Insert records
* Update records
* Delete records

They should not decide gameplay rules.

---

# Design Rule

Commands ask for work.

Services perform work.

Database files store work.

This separation keeps the project easier to test, debug, and expand.
