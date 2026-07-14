# Adding Commands

This document describes the standard process for creating new slash commands.

---

# Purpose

Commands provide the user-facing interface for the bot.

Commands should remain simple and delegate most work to services and modules.

---

# Responsibilities

Commands should handle:

* User input
* Validation
* Replies
* Error messages

Commands should avoid:

* Database queries
* Complex calculations
* Business logic

Those responsibilities belong inside modules and services.

---

# Standard Structure

Typical commands export:

```ts
export const data = ...
```

and:

```ts
export async function execute(...)
```

---

# Example Flow

```text
Slash Command
↓
Command File
↓
Service or Module
↓
Database
↓
Reply
```

---

# Good Example

```text
/profile
↓
profile.ts
↓
profileService.ts
↓
users table
↓
embed response
```

---

# Design Rule

Keep commands thin.

Move reusable logic into services.

If logic may be reused by another command, it probably belongs in a module.

---

# Error Handling

Commands should:

* Validate inputs.
* Handle failures gracefully.
* Return helpful messages.

Commands should avoid crashing the bot.

---

# Multi-Server Support

Never hardcode guild IDs or server-specific values unless absolutely necessary.

Future communities should be able to use the same command system.

---

# Philosophy

Commands are interfaces.

Modules contain behavior.

Databases store information.

Keeping those responsibilities separate improves maintainability.
