# Lore Case Permissions

The Lore Case permission system protects the Chronicle Branch gameplay loop.

Its purpose is not to make lore bureaucratic. Its purpose is to make each role feel meaningful by ensuring that official lore case actions are performed by the correct community role.

Permissions control who may perform a lore action.

Permissions do not mean every lore case must pass through every stage.

## Core Rule

A user may only advance a lore case through the stage assigned to their lore role.

Everyone may discuss lore socially, but official case advancement is role-gated.

## Lifecycle Foundation

```text
Wanderer notes
→ Seeker discovers
→ Wayfarer verifies
→ Chronicler records
→ Scholar interprets
→ Steward/Bard explains
→ Hearthkeeper introduces
→ Watcher/Admin closes or continues

## Final Lore Case Command Permissions

The Lore Case system uses role-gated gameplay permissions. Commands may be visible to users, but the bot enforces who may advance each stage.

| Command | Allowed Lore Role(s) | Purpose |
|---|---|---|
| `/lore discover` | Seeker | Submit a raw lore discovery. |
| `/lore note` | Wanderer, Seeker, Chronicler | Add supporting notes, sightings, or fragments. |
| `/lore verify` | Wayfarer | Confirm that a discovery has been checked or followed up. |
| `/lore record` | Chronicler | Preserve the discovery as an official record. |
| `/lore interpret` | Scholar | Add interpretation, theory, or meaning. |
| `/lore explain` | Steward, Bard | Translate the discovery for broader community understanding. |
| `/lore introduce` | Hearthkeeper | Bring the discovery safely into the wider community. |
| `/lore close` | Watcher/Admin | Close or resolve a lore case. |
| `/lore continue` | Watcher/Admin | Mark a lore case as continued for future discovery. |

## Design Rules

- Lore permissions are guild-specific.
- Discord Administrators bypass lore role checks.
- Lore gameplay roles are mapped through `/lore-role`.
- Stewards and Bards may explain lore, but they do not control rewards.
- Watcher/Admin actions are reserved for final case direction.
- Ordinary participation should remain possible through notes and public discussion.
- The system should support flexible case depth. Not every discovery needs the full lifecycle.
