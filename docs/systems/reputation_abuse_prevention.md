# Reputation Abuse Prevention

## Status

Phase 6.5 Design Specification  
Implementation Status: Not yet implemented

---

# Purpose

The Reputation System must reward trust without becoming farmable.

Reputation should grow from genuine community contribution, not trading, pressure, popularity, or alternate accounts.

The goal is not to prevent every possible abuse case on day one.

The goal is to make abuse:

```text
slow
visible
reversible
not worth the effort
```

---

# Core Principle

Reputation should be difficult to farm because it is:

```text
rate-limited
audited
server-scoped
reason-based
revocable
not directly tied to currency
```

Do not make reputation a major economy faucet.

Do not attach large Lumens rewards to reputation.

Do not create prizes for being ranked first.

---

# Abuse Risks

## 1. Self-Reputation

Risk:

A user gives reputation to themselves.

Rule:

```text
Users cannot give reputation to themselves.
```

Response:

```text
🏮 You cannot recognize yourself.

Kindness shared with others keeps the campfire burning.
```

---

## 2. Bot Reputation

Risk:

Users give reputation to bots.

Rule:

```text
Bots cannot receive member-given reputation.
```

Response:

```text
🏮 Constructs do not require reputation.
```

---

## 3. Reputation Trading

Risk:

Two members repeatedly give reputation to each other.

Example:

```text
Joshua gives Raven +1
Raven gives Joshua +1
repeat weekly
```

Mitigations:

```text
same-recipient cooldown
pair history tracking
moderator history review
optional suspicious activity report
```

Recommended rule:

```text
A giver may only reputation the same recipient once every 7 days.
```

---

## 4. Reputation Rings

Risk:

Groups rotate reputation between each other.

Example:

```text
A → B
B → C
C → D
D → A
```

Mitigations:

```text
global give cooldown
history logging
future suspicious cluster detection
no direct Lumens rewards
no monthly prizes
```

Avoid making this profitable.

---

## 5. Alt Account Farming

Risk:

A user creates alternate accounts to feed reputation to a main account.

Mitigations for Phase 1:

```text
cooldowns
reason required
moderator history
server-scoped audit trail
```

Future mitigations:

```text
minimum server membership age
minimum message activity
minimum account age
manual suspicious account review
```

Recommended future defaults:

```text
Minimum server membership age: 7 days
Minimum prior messages: 10
```

Do not add these too early unless needed.

They may punish quiet legitimate members.

---

## 6. Popularity Contest Behavior

Risk:

Reputation becomes a popularity score.

Symptoms:

```text
begging for reputation
rep-for-rep behavior
leaderboard obsession
users feeling excluded
```

Mitigations:

```text
gentle leaderboard language
no rank-one prizes
no weekly winner rewards
required reason
slow cooldowns
private moderation
```

Language should emphasize:

```text
gratitude
trust
recognition
community warmth
```

Avoid language like:

```text
winner
top player
most powerful
best member
```

---

## 7. Pressure or Begging

Risk:

Users ask others directly for reputation.

Examples:

```text
Give me rep.
Rep me back.
I helped you, so you owe me.
```

Policy:

```text
Reputation should be voluntary.
```

Recommended moderation response:

```text
First offense: remind
Repeat behavior: remove invalid reputation
Severe behavior: restrict reputation access
```

---

## 8. Vague or Low-Quality Reasons

Risk:

Users give reputation with meaningless reasons.

Examples:

```text
cool
nice
lol
rep
because
```

Mitigations:

```text
minimum reason length
moderator review
future reason quality checks
```

Recommended Phase 1 rule:

```text
Minimum reason length: 10 characters
Maximum reason length: 200 characters
```

Do not over-police wording.

A simple sincere reason is acceptable.

---

## 9. Moderator Over-Awarding

Risk:

Staff inflate reputation manually.

Mitigations:

```text
reason required
amount limits
all awards logged
history visible
permission gate
```

Recommended defaults:

```text
/rep award amount range: 1–5
```

Large awards should not exist in Phase 1.

---

## 10. Negative Reputation Abuse

Risk:

Downvotes or negative rep create retaliation.

Phase 1 rule:

```text
No member-given negative reputation.
```

Corrections should use:

```text
revocation
```

not punishment scoring.

The Lantern rewards warmth.

It does not publicly count failures.

---

# Cooldown Design

## Global Give Cooldown

Recommended:

```text
24 hours
```

Meaning:

A member can give reputation once per day.

Purpose:

```text
prevents spam
makes recognition feel meaningful
slows abuse
```

---

## Same-Recipient Cooldown

Recommended:

```text
7 days
```

Meaning:

A member cannot give reputation to the same person again for one week.

Purpose:

```text
reduces rep trading
encourages broader recognition
```

---

## Moderator Award Cooldown

Optional.

Not required in Phase 1.

Instead, use:

```text
permission gate
logging
small amount limits
```

---

# Logging Requirements

Every reputation action must log:

```text
event id
guild id
giver id
recipient id
amount
source
reason
created at
revocation status
```

Every revocation must log:

```text
revoked at
revoked by
revocation reason
```

No silent edits.

No hard deletion.

---

# Abuse Investigation Tools

Phase 1:

```text
/rep history user
```

Should show:

```text
recent received reputation
recent given reputation
source
reason
timestamp
revoked status
```

---

Future:

```text
/rep suspicious
```

May show:

```text
repeated pairs
fast reputation growth
closed reputation loops
young accounts giving reputation
high moderator award volume
```

---

# Suspicious Pattern Examples

## Repeated Pair

```text
User A gave User B reputation 5 times.
User B gave User A reputation 5 times.
```

Flag level:

```text
medium
```

---

## Closed Ring

```text
A → B
B → C
C → A
```

Flag level:

```text
medium
```

---

## Young Account Burst

```text
New accounts gave one user reputation shortly after joining.
```

Flag level:

```text
high
```

---

## Moderator Spike

```text
One moderator awarded 40 reputation in one day.
```

Flag level:

```text
medium/high
```

---

# Recommended Moderator Actions

## Light Abuse

Examples:

```text
low-quality reasons
minor rep-back behavior
first-time begging
```

Response:

```text
educate
warn
remove invalid events if needed
```

---

## Repeated Abuse

Examples:

```text
rep trading
organized farming
pressure behavior
```

Response:

```text
remove invalid events
temporary command restriction later
manual review
```

---

## Severe Abuse

Examples:

```text
alt farming
mass manipulation
staff abuse
```

Response:

```text
remove invalid events
restrict access
review permissions
possible server moderation action
```

---

# Design Constraints

Do not overbuild Phase 1.

Avoid:

```text
complex machine learning
automatic punishments
public shame
aggressive anti-alt rules
```

Start with:

```text
cooldowns
reason requirements
ledger history
soft revocation
moderator visibility
```

That is enough for early scale.

---

# Privacy Rules

Do not publicly announce:

```text
reputation removals
abuse flags
moderator investigations
suspected alt behavior
```

Publicly announce only positive recognition.

Corrections should remain quiet.

---

# System Health Metrics

Future metrics to watch:

```text
average reputation given per day
number of unique givers
number of unique recipients
top giver-recipient pairs
revoked event count
moderator award count
new account reputation activity
```

Healthy signs:

```text
many unique givers
many unique recipients
specific reasons
slow steady growth
few revocations
```

Unhealthy signs:

```text
same pairs repeatedly
vague reasons
sudden spikes
leaderboard obsession
many appeals
```

---

# Relationship to Rewards

Phase 1 rule:

```text
Reputation should not directly generate Lumens.
```

Future allowed use:

```text
unlock trusted titles
unlock mentor eligibility
unlock event host eligibility
unlock cosmetic recognition
```

Avoid:

```text
cash-equivalent rewards
gift cards
merchandise priority
large currency bonuses
```

Trust should not become a marketplace.

---

# Final Rule

Make abuse boring.

If reputation farming is slow, visible, reversible, and not profitable, most users will not bother.

The system should protect the campfire without making the campfire feel guarded by walls.
