# Admin Setup Guide

This document describes the basic server setup for running The Zealot's Lantern bot.

---

# Server

The bot currently runs on an Ubuntu DigitalOcean droplet.

Primary project location:

```text
/home/lantern/lantern-bot
```

---

# Runtime

Required tools:

* Node.js
* npm
* PostgreSQL
* PM2
* Nginx
* Certbot
* Backblaze B2 CLI

---

# Bot Process

The bot is managed by PM2.

Common commands:

```bash
pm2 status
pm2 logs lantern-bot
pm2 restart lantern-bot
pm2 save
```

---

# Build Process

After code changes:

```bash
npm run build
```

If the build succeeds:

```bash
pm2 restart lantern-bot
```

---

# Environment Variables

The bot requires environment configuration.

Common variables:

```text
DISCORD_TOKEN
DATABASE_URL
CLIENT_ID
```

Secrets should not be committed to Git.

---

# Database

Database:

```text
lantern_bot
```

Bot database role:

```text
lantern_user
```

The bot should use least-privilege database access.

---

# Backups

Database backups are handled through a daily cron job and uploaded to Backblaze B2.

Backup bucket:

```text
zealots-lantern-backups
```

---

# Maintenance Rule

Before making major changes:

1. Check `git status`.
2. Build after small edits.
3. Restart PM2 only after successful builds.
4. Watch logs after restarting.
