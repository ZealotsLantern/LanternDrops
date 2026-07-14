import { Client } from "discord.js";

import { getIdentity } from "./identityRepository";
import { notifyTitleUnlocked } from "./titleNotifications";
import { grantFirstLightTitle } from "./titleHooks";

export async function checkIdentityIntroductionMilestone(
  client: Client,
  guildId: string,
  discordId: string
): Promise<void> {
  const identity = await getIdentity(guildId, discordId);

  if (!identity) {
    return;
  }

  const hasJourney =
    identity.currentJourney !== null &&
    identity.currentJourney.trim().length > 0;

  const hasNote =
    identity.campfireNote !== null &&
    identity.campfireNote.trim().length > 0;

  if (!hasJourney || !hasNote) {
    return;
  }

  const newlyUnlocked = await grantFirstLightTitle(
    guildId,
    discordId
  );

  if (newlyUnlocked) {
    await notifyTitleUnlocked(
      client,
      discordId,
      "FIRST_LIGHT"
    );
  }
}
