# Coding Standards

This document defines the development principles used by The Zealot's Lantern.

---

# Purpose

The goal of these standards is to prioritize:

* Stability
* Maintainability
* Type safety
* Long-term development

Speed should never come at the expense of reliability.

---

# Build Frequently

Prefer:

```text
Small change
↓
Build
↓
Verify
↓
Continue
```

Avoid:

```text
Twenty changes
↓
Build
↓
Fifty errors
```

---

# Avoid Broad Search-and-Replace

Do not blindly modify large sections of code.

Shared helpers, command replies, channel messages, and services may have different requirements.

Understand where code is used before changing it.

---

# Keep Commands Thin

Commands should:

* Validate inputs.
* Reply to users.
* Handle errors.

Commands should avoid:

* Database queries.
* Complex calculations.
* Business logic.

---

# Put Business Logic in Modules

Reusable logic belongs inside modules and services.

If multiple commands need the same logic, it should exist in one place.

---

# Respect TypeScript

Compiler errors are valuable.

Do not silence warnings without understanding them.

TypeScript exists to prevent bugs.

---

# Database Philosophy

The running bot should normally have permission to:

* SELECT
* INSERT
* UPDATE
* DELETE

Schema changes should be performed through migrations or manual administration.

The bot should not modify table structures.

---

# Multi-Server Support

Avoid hardcoding:

* Guild IDs
* Role IDs
* Channel IDs

Prefer configuration and reusable systems.

---

# Documentation Matters

Future developers should be able to understand the project without reading every source file.

Document systems before expanding them.

---

# Debugging Philosophy

When problems occur:

1. Read the error.
2. Change one thing.
3. Build.
4. Verify.
5. Continue.

Avoid making multiple changes at once.

---

# Maintenance Rule

Long-term maintainability is more important than short-term speed.

A slower but stable system is better than a fast but fragile one.

---

# Final Principle

Make it work.

Make it understandable.

Make it maintainable.

Then make it bigger.
