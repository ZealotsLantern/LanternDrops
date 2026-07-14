import { Client } from "discord.js";

import {
  createIdentityIfMissing,
  getIdentity,
  updateCampfireNote,
  updateCurrentJourney,
  UserIdentity,
} from "./identityRepository";
import { checkIdentityIntroductionMilestone } from "./identityMilestones";

export async function ensureIdentityExists(
  guildId: string,
  discordId: string
): Promise<void> {
  await createIdentityIfMissing(guildId, discordId);
}

export async function getOrCreateIdentity(
  guildId: string,
  discordId: string
): Promise<UserIdentity> {
  await ensureIdentityExists(guildId, discordId);

  const identity = await getIdentity(guildId, discordId);

  if (!identity) {
    throw new Error("Failed to create identity.");
  }

  return identity;
}

export async function setCurrentJourney(
  client: Client,
  guildId: string,
  discordId: string,
  currentJourney: string
): Promise<void> {
  await ensureIdentityExists(guildId, discordId);

  await updateCurrentJourney(
    guildId,
    discordId,
    currentJourney
  );

  await checkIdentityIntroductionMilestone(
    client,
    guildId,
    discordId
  );
}

export async function setCampfireNote(
  client: Client,
  guildId: string,
  discordId: string,
  campfireNote: string
): Promise<void> {
  await ensureIdentityExists(guildId, discordId);

  await updateCampfireNote(
    guildId,
    discordId,
    campfireNote
  );

  await checkIdentityIntroductionMilestone(
    client,
    guildId,
    discordId
  );
}
