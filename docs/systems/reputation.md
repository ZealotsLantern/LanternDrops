# Reputation System

## Status

Design Phase: Phase 6.5  
Implementation Status: Not yet implemented

---

## Purpose

The Reputation System measures trust, helpfulness, and positive community presence within a server.

It is not an activity score.

XP rewards participation.  
Lumens reward earned engagement.  
Achievements reward milestones.  
Reputation rewards community trust.

The core question reputation should answer is:

> Who consistently strengthens the campfire?

---

## Design Goals

The Reputation System must support:

- Long-term stability
- Multi-server use
- Abuse prevention
- Low moderator workload
- Auditability
- Cozy community identity
- MMO-inspired progression without hostile competition

Reputation should feel meaningful, slow, and earned.

---

## Core Principles

### Reputation Is Server-Scoped

Reputation belongs to a user within a specific guild.

A user may be trusted in one server and unknown in another.

All reputation records must include:

```text
guild_id
recipient_discord_id
giver_discord_id
