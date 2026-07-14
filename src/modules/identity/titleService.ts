import { TITLE_DEFINITIONS } from "./identityConfig";
import { IdentitySourceType } from "./identityTypes";
import {
  equipTitle,
  getEquippedTitle,
  getUnlockedTitles,
  hasTitle,
  unlockTitle,
} from "./titleRepository";
import { ensureIdentityExists } from "./identityService";

export async function grantTitle(
  guildId: string,
  discordId: string,
  titleCode: string,
  sourceType: IdentitySourceType,
  sourceId?: string
): Promise<boolean> {
  const titleExists = TITLE_DEFINITIONS.some(
    (title) => title.code === titleCode
  );

  if (!titleExists) {
    throw new Error(`Unknown title code: ${titleCode}`);
  }

  await ensureIdentityExists(guildId, discordId);

  return unlockTitle(
    guildId,
    discordId,
    titleCode,
    sourceType,
    sourceId
  );
}

export async function getUserTitles(
  guildId: string,
  discordId: string
): Promise<string[]> {
  await ensureIdentityExists(guildId, discordId);

  return getUnlockedTitles(guildId, discordId);
}

export async function setEquippedTitle(
  guildId: string,
  discordId: string,
  titleCode: string
): Promise<void> {
  await ensureIdentityExists(guildId, discordId);

  const ownsTitle = await hasTitle(guildId, discordId, titleCode);

  if (!ownsTitle) {
    throw new Error("User does not own this title.");
  }

  await equipTitle(guildId, discordId, titleCode);
}

export async function getCurrentTitle(
  guildId: string,
  discordId: string
): Promise<string | null> {
  await ensureIdentityExists(guildId, discordId);

  return getEquippedTitle(guildId, discordId);
}
