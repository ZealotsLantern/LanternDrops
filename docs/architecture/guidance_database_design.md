# Guidance Database Design

Phase 7.1 intentionally avoids creating a large Mentor subsystem.

Guidance is treated as recognized behavior rather than a separate identity.

The architecture should remain lightweight and leverage existing systems whenever possible.

---

# Philosophy

Favor reuse over expansion.

If existing systems can represent guidance, they should be used before introducing new tables.

Avoid creating:

- Mentor XP
- Mentor currencies
- Mentor levels
- Mentor leaderboards
- Separate progression ladders

Complexity should only be added when necessary.

---

# Existing Systems

Most guidance-related recognition can already be represented by:

- Reputation
- Achievements
- Titles
- Notifications
- Profile statistics

These systems should be preferred.

---

# Optional Table

guidance_events

Purpose:

Track meaningful newcomer assistance events.

Example:

| Column |
|---------|
| id |
| guild_id |
| helper_discord_id |
| newcomer_discord_id |
| event_type |
| created_at |

---

# Event Types

Possible values:

- WELCOME
- QUESTION_HELPED
- FIRST_DAY_SUPPORT
- GUIDE_ACKNOWLEDGED

These values may expand over time.

---

# Safeguards

A helper should only receive credit when:

- The newcomer meets minimum account age requirements.
- The newcomer meets minimum server age requirements.
- Duplicate interactions are limited.
- Cooldowns are respected.
- Abuse checks pass.

---

# Multi-Server Support

All records must include:

- guild_id
- helper_discord_id
- newcomer_discord_id

Guidance recognition should remain server-specific.

No global guide system should exist.

---

# Relationship to Reputation

Guidance interactions should not automatically grant reputation.

Reputation and guidance should remain loosely coupled.

This prevents:

- Visibility snowballing.
- Reputation monopolies.
- Social hierarchy formation.

---

# Relationship to Achievements

Guidance achievements should be the primary reward mechanism.

Achievements provide recognition without introducing power.

---

# Relationship to Profiles

Profiles may eventually display:

Travelers Assisted: 17

This value should be informational.

Not competitive.

---

# Leaderboards

No leaderboards should exist.

The purpose of guidance is community health.

Not optimization.

---

# Future Expansion Rule

Before adding new tables, ask:

"Can this be represented using existing systems?"

If the answer is yes, prefer the simpler approach.
