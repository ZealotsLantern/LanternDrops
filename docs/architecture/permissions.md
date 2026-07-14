# Permissions Architecture

This document describes how permissions are handled by The Zealot's Lantern.

---

# Purpose

Permissions protect administrative functionality and prevent abuse.

The goal is to provide security without unnecessary complexity.

---

# Principles

Permissions should be:

* Clear
* Configurable
* Multi-server capable
* Easy to maintain

Avoid hardcoding server-specific values whenever possible.

---

# Current Admin Commands

Current administrative commands include:

* test-achievement
* reset-achievement
* test-level
* test-level-up
* test-progress
* test-quest

These commands should not be available to ordinary users.

---

# Current Protection

Administrative commands currently rely on:

```text id="j8lty9"
PermissionFlagsBits.Administrator
```

This approach is acceptable during development.

---

# Future Permission Gates

Long-term, administrator permissions should be replaced by configurable role-based access.

Examples:

* Moderator role
* Developer role
* Economy manager role

---

# Configuration

Authorized roles should:

* Be configurable.
* Be stored in the database.
* Support multiple servers.

Permission values should not be hardcoded into source files.

---

# Multi-Server Support

Different communities may choose different roles.

The permission system should adapt to each server rather than assuming a single structure.

---

# Least Privilege

Users should receive only the permissions required for their responsibilities.

This principle should apply to:

* Commands
* Roles
* Database access
* Future integrations

---

# Design Philosophy

Security should protect the community while remaining simple and maintainable.

Configurability is preferred over hardcoded assumptions.
