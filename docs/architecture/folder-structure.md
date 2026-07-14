# Folder Structure

This document describes the overall organization of The Zealot's Lantern codebase.

---

# Purpose

The project is organized to promote:

* Maintainability
* Scalability
* Reusability
* Clear separation of responsibilities

---

# Root Structure

```text
src/
commands/
database/
events/
handlers/
modules/
utils/
types/
```

---

# Commands

Location:

```text
src/commands/
```

Purpose:

Contains user-facing and admin slash commands.

Examples:

* Economy commands
* Quest commands
* Admin commands

Commands should focus on:

* Validation
* User interaction

Commands should avoid:

* Database logic
* Complex business rules

---

# Modules

Location:

```text
src/modules/
```

Purpose:

Contains reusable business logic.

Examples:

* XP
* Achievements
* Quests
* Economy
* Voice tracking

Modules should contain the majority of application logic.

---

# Database

Location:

```text
src/database/
```

Purpose:

Handles database access and migrations.

Responsibilities:

* Queries
* Connection management
* Seed files
* Future migrations

---

# Handlers

Location:

```text
src/handlers/
```

Purpose:

Process Discord events and interactions.

Examples:

* interactionHandler
* buttonHandler
* modalHandler

Handlers coordinate systems but should avoid heavy logic.

---

# Events

Location:

```text
src/events/
```

Purpose:

Respond to Discord events.

Examples:

* Message events
* Voice events
* Guild events

---

# Utilities

Location:

```text
src/utils/
```

Purpose:

Shared helpers and reusable functions.

Examples:

* Embed builders
* Formatting helpers
* Constants

---

# Types

Location:

```text
src/types/
```

Purpose:

Shared TypeScript interfaces and types.

---

# Design Philosophy

Business logic should live inside modules.

Commands and handlers should remain thin.

This separation makes the project easier to maintain and test.
