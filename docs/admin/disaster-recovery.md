# Disaster Recovery

This document describes the recovery procedure for The Zealot's Lantern.

---

# Purpose

Disaster recovery ensures that the community can be restored after:

* Server failure
* Accidental deletion
* Database corruption
* Human error
* Infrastructure loss

The goal is to restore service with minimal loss of progress.

---

# Recovery Priorities

Restore in this order:

1. Server
2. Source code
3. Database
4. Environment variables
5. PM2
6. Reverse proxy
7. SSL certificates

---

# Step 1: Provision a New Server

Create a new Ubuntu server.

Install:

* Node.js
* npm
* PostgreSQL
* PM2
* Nginx
* Certbot
* Backblaze B2 CLI

---

# Step 2: Restore Source Code

Clone the repository:

```bash
git clone <repository>
```

Install dependencies:

```bash
npm install
```

Build:

```bash
npm run build
```

---

# Step 3: Restore Database

Create:

```text
lantern_bot
```

Restore from backup:

```bash
gunzip backup.sql.gz

psql lantern_bot < backup.sql
```

---

# Step 4: Restore Environment Variables

Restore:

```text
DISCORD_TOKEN
DATABASE_URL
CLIENT_ID
```

Verify that secrets are correct.

---

# Step 5: Start the Bot

Run:

```bash
pm2 start dist/index.js --name lantern-bot
```

Save PM2:

```bash
pm2 save
```

Verify:

```bash
pm2 status
pm2 logs lantern-bot
```

---

# Step 6: Restore Nginx and SSL

Verify:

* Domain records
* Nginx configuration
* SSL certificates

Test:

* Main domain
* API domain

---

# Step 7: Verify Bot Health

Confirm:

* Slash commands work.
* XP awards correctly.
* Voice tracking works.
* Achievements work.
* Quest progress works.
* Database writes succeed.

---

# Design Philosophy

Community progress should be recoverable.

Failures should be inconvenient, not catastrophic.

Preparation is more valuable than speed during recovery.
