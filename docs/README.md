### Systems

Core bot systems such as XP, Lumens, achievements, quests, voice rewards, and notifications.

Location:

```text
docs/systems/
```

### Architecture

Technical structure of the bot, including database design, event flow, services, handlers, and folder layout.

Location:

```text
docs/architecture/
```

### Admin

Deployment, environment variables, backups, permissions, migrations, and recovery procedures.

Location:

```text
docs/admin/
```

### Developer

Guides for adding new commands, achievements, quests, services, and future integrations.

Location:

```text
docs/developer/
```

### Visual Identity

Branding, color palette, embed style, tone, and Watcher personality guidelines.

Location:

```text
docs/visual_identity.md
```

### Roadmap

Completed phases and planned future phases.

Location:

```text
docs/roadmap.md
```

## Current Phase

Phase 6: Documentation and Developer Experience

This phase focuses on making the bot easier to understand, maintain, and safely expand before adding more large systems.

## Project Priorities

The Zealot's Lantern bot should prioritize:

- Stability
- Maintainability
- Clear documentation
- Safe database changes
- Low manual admin workload
- Multi-server readiness
- Long-term economy health
- Consistent visual identity

## Maintenance Rule

Do not make broad code changes without understanding where the code is used.

Shared helpers, command replies, channel messages, database services, and event handlers may have different requirements.

Prefer small edits, frequent builds, and clear documentation.
