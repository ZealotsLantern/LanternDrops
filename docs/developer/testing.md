# Testing Procedures

This document describes how new features should be tested before deployment.

---

# Purpose

Testing helps prevent bugs and protects community progress.

The goal is to catch problems before they affect users.

---

# Development Philosophy

Prefer:

```text
Small change
↓
Build
↓
Test
↓
Deploy
```

Avoid:

```text
Large change
↓
Deploy
↓
Hope
```

---

# Standard Process

## Step 1

Make a small change.

---

## Step 2

Build the project.

```bash
npm run build
```

Fix all errors before continuing.

---

## Step 3

Restart the bot.

```bash
pm2 restart lantern-bot
```

---

## Step 4

Watch logs.

```bash
pm2 logs lantern-bot
```

Verify:

* No crashes.
* No unexpected warnings.
* No database errors.

---

## Step 5

Test the feature manually.

Examples:

### Commands

Verify:

* Successful execution.
* Invalid inputs.
* Error handling.

---

### XP

Verify:

* XP awards.
* Level-up behavior.
* Notifications.

---

### Voice

Verify:

* Session tracking.
* Pause and resume.
* Anti-AFK rules.

---

### Achievements

Verify:

* Database insertion.
* Notifications.
* Duplicate protection.

---

### Quests

Verify:

* Progress updates.
* Completion.
* Reward distribution.

---

# Build Frequently

Prefer many small builds over one large build.

---

# Debugging Philosophy

When errors occur:

1. Read the error.
2. Change one thing.
3. Build again.
4. Verify.
5. Continue.

Avoid changing multiple things simultaneously.

---

# Production Rule

Never deploy code that does not build cleanly.

Warnings should be investigated rather than ignored.
