# Reputation Error Handling

## Status

Phase 6.5 Engineering

Implementation Status: Future

---

# Purpose

The Reputation System should fail gracefully.

Errors are inevitable.

Corruption is not.

The system must preserve:

- trust
- history
- consistency
- user experience

under both expected and unexpected failures.

---

# Core Principle

Bad:

```text
crash
corrupt data
partial writes
duplicate reputation
```

Good:

```text
rollback
recover
retry
log
```

---

# Philosophy

Users should experience:

```text
simple
friendly
human
```

Developers should receive:

```text
detailed
actionable
structured
```

messages.

---

# Error Categories

```text
Validation Errors

Business Rule Errors

Database Errors

Concurrency Errors

Notification Errors

Achievement Errors

Analytics Errors

Unexpected Errors
```

---

# Validation Errors

Examples:

```text
self reputation

bot target

missing reason

invalid amount
```

These are expected.

---

User response:

```text
🏮 You cannot recognize yourself.

Kindness shared with others keeps the campfire burning.
```

No stack traces.

No error codes.

---

# Business Rule Errors

Examples:

```text
24-hour cooldown

7-day pair cooldown
```

Response:

```text
🏮 You recently recognized this Lantern.

Spread warmth throughout the campfire before returning.
```

---

These are not failures.

They are normal system behavior.

---

# Database Errors

Examples:

```text
connection loss

timeout

transaction failure
```

Expected behavior:

```text
rollback

log error

return friendly message
```

---

User response:

```text
🏮 The campfire flickers for a moment.

Please try again shortly.
```

---

# Concurrency Errors

Example:

Double-submit.

Two requests arrive simultaneously.

---

Expected:

```text
one succeeds

one rejected
```

Never:

```text
duplicate reputation
```

---

User response:

```text
🏮 Your recognition has already been shared.
```

---

# Notification Errors

Examples:

```text
channel missing

DM disabled

Discord outage
```

---

Expected:

```text
notification fails

reputation succeeds
```

Never rollback trust because Discord is unavailable.

---

Log:

```text
WARNING
Notification delivery failed
```

---

# Achievement Errors

Example:

AchievementService unavailable.

Expected:

```text
reputation succeeds

achievement retried later
```

---

Never:

```text
rollback reputation
```

because a badge failed.

---

# Analytics Errors

Expected:

```text
log warning

continue
```

Analytics are optional.

Trust is essential.

---

# Cache Errors

Cache update fails.

Expected:

```text
rollback transaction
```

because cache consistency matters.

---

Cache read fails.

Expected:

```text
fallback to ledger
```

Slower.

Still correct.

---

# Repository Errors

Repositories should throw:

```ts
DatabaseError

NotFoundError

ConstraintError
```

Services translate them into:

```text
user-friendly responses
```

Repositories should never know Discord exists.

---

# Event Bus Errors

Subscriber crashes.

Example:

```text
NotificationService
```

fails.

Expected:

```text
ReputationService unaffected
```

Consumers should fail independently.

---

# Unexpected Errors

Catch-all.

Examples:

```text
null values

unknown exceptions

future bugs
```

Expected:

```text
rollback

log

friendly message
```

---

User response:

```text
🏮 Something unexpected disturbed the campfire.

Please try again later.
```

---

# Logging

Errors should record:

```text
timestamp

guild_id

user_id

operation

error type

stack trace
```

Logs are for developers.

Not users.

---

# Error Severity

## INFO

Expected behavior.

Examples:

```text
cooldown active
```

---

## WARNING

Recoverable issue.

Examples:

```text
notification failure

achievement failure
```

---

## ERROR

Operation failed.

Examples:

```text
transaction rollback
```

---

## CRITICAL

Possible corruption.

Examples:

```text
ledger inconsistency
```

These require immediate investigation.

---

# Recovery Philosophy

Slow system:

acceptable.

Unavailable notifications:

acceptable.

Missing badge:

acceptable.

Lost trust:

unacceptable.

Corrupted history:

unacceptable.

---

# Administrative Recovery

Future tools:

```text
/rep rebuild

/rep verify

/rep repair
```

Purpose:

Restore caches.

Verify consistency.

Never rewrite history.

---

# Testing

Verify:

```text
database disconnects

notification failures

achievement failures

cache corruption

duplicate requests

unexpected exceptions
```

---

# MMO Principle

Players forgive outages.

Players forgive bugs.

Players rarely forgive lost progress.

---

# Final Principle

The Lantern may flicker.

But it should never forget.
