# Reputation Moderation

## Purpose

The Reputation System should require very little moderator intervention.

Most reputation exchanges should happen naturally between members.

Moderators are not expected to manually approve reputation.

Instead, moderation tools exist primarily to:

- investigate abuse
- reverse invalid reputation events
- reward exceptional contributions
- maintain trust in the system

---

# Core Philosophy

Moderators are custodians of the campfire.

They should rarely create reputation.

Most reputation should come from the community itself.

Manual moderator awards should feel special and uncommon.

---

# Reputation Event Audit Trail

Every reputation action must be recorded.

Nothing should silently disappear.

This allows moderators to review:

- who gave reputation
- who received reputation
- when it occurred
- why it occurred
- where it came from
- whether it was revoked

Recommended tracked fields:

```text
event_id
guild_id
giver_discord_id
recipient_discord_id
amount
source
reason
created_at
revoked_at
revoked_by
revocation_reason
