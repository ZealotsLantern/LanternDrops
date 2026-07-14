# Database Migrations

This document describes how schema changes should be performed.

---

# Purpose

The goal of migrations is to safely evolve the database without risking corruption or unexpected behavior.

---

# Principle

The running bot should not modify table structures.

The bot should normally have permission to:

* SELECT
* INSERT
* UPDATE
* DELETE

Schema changes should be performed separately.

---

# Examples of Schema Changes

Examples include:

* Creating tables
* Adding columns
* Removing columns
* Creating indexes
* Modifying constraints

These operations should not be performed automatically by the bot.

---

# Migration Workflow

```text
Design change
↓
Create migration
↓
Review migration
↓
Apply manually
↓
Verify schema
↓
Deploy updated bot
```

---

# Build First

Before deploying schema changes:

```bash
npm run build
```

Ensure the code compiles successfully.

---

# Verify Permissions

Confirm that:

* The administrator account can alter tables.
* The bot account cannot alter tables.

This follows the principle of least privilege.

---

# Backup First

Always create or verify backups before applying migrations.

Protecting community progress is more important than speed.

---

# Recovery

If a migration fails:

1. Stop.
2. Restore from backup if necessary.
3. Correct the migration.
4. Reapply carefully.

Avoid making emergency changes without understanding the failure.

---

# Design Philosophy

Schema changes should be:

* Deliberate
* Reviewed
* Reversible
* Documented

The database is a long-term asset and should be treated accordingly.
