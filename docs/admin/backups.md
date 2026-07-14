# Backup Procedures

This document describes how backups are handled for The Zealot's Lantern.

---

# Purpose

Backups protect the project against:

* Hardware failure
* Human error
* Corrupted databases
* Accidental deletion

The goal is to ensure that community progress is recoverable.

---

# Database

Primary database:

```text
lantern_bot
```

---

# Backup Storage

Backups are uploaded to:

```text
zealots-lantern-backups
```

Storage provider:

* Backblaze B2

---

# Backup Schedule

Current schedule:

* Daily
* 2:00 AM

Backups are created automatically using a cron job.

---

# Backup Process

Typical workflow:

```text
PostgreSQL
↓
pg_dump
↓
Compression
↓
Backblaze B2 upload
```

---

# Important Rule

Backups should be tested periodically.

A backup is only useful if it can be restored successfully.

---

# Recovery Priorities

Critical data:

1. Users
2. XP
3. Levels
4. Lumens
5. Achievements
6. Quest progress
7. Voice sessions

---

# Design Philosophy

Automatic backups should require minimal administrator intervention.

Human error should never permanently destroy community progress.

---

# Future Improvements

Possible additions:

* Multiple backup locations
* Weekly snapshots
* Monthly archives
* Restoration verification
* Disaster recovery testing
