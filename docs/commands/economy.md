# Economy Commands

This document describes the economy-related commands for The Zealot's Lantern.

---

# Purpose

Economy commands allow members to view their Lumens, inspect their profile, browse the shop, redeem rewards, and view their inventory.

---

# Commands

## /balance

Shows the member's current Lumens balance.

Use this command to quickly check available currency.

---

## /profile

Shows the member's progression profile.

Profile information may include:

* Level
* XP
* Lumens
* Title
* Share prompt

---

## /shop

Shows available rewards or items.

Members can browse what they may redeem with Lumens.

---

## /redeem

Redeems a shop item or reward.

This command should validate:

* Item exists.
* Member has enough Lumens.
* Reward can be redeemed.
* Inventory or reward state is updated safely.

---

## /inventory

Shows the member's owned rewards or items.

Use this command to check what has already been redeemed.

---

# Design Rules

Economy commands should:

* Be easy to understand.
* Use clear replies.
* Avoid exposing internal database details.
* Protect against invalid redemptions.
* Avoid creating inflation or exploit paths.

---

# Related Systems

* Economy System
* XP System
* Quest Engine
* Achievement System
