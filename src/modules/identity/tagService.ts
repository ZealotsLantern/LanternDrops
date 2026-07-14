import { COMPANION_TAGS } from "./identityConfig";
import {
  getCompanionTags,
  setCompanionTags,
} from "./tagRepository";
import { ensureIdentityExists } from "./identityService";

const MAX_COMPANION_TAGS = 3;

export async function getUserCompanionTags(
  guildId: string,
  discordId: string
): Promise<string[]> {
  await ensureIdentityExists(guildId, discordId);

  return getCompanionTags(guildId, discordId);
}

export async function updateUserCompanionTags(
  guildId: string,
  discordId: string,
  tagCodes: string[]
): Promise<void> {
  await ensureIdentityExists(guildId, discordId);

  const normalizedTags = tagCodes.map((tagCode) =>
    tagCode.trim().toUpperCase()
  );

  const uniqueTags = [...new Set(normalizedTags)];

  if (uniqueTags.length > MAX_COMPANION_TAGS) {
    throw new Error("You may choose up to 3 companion tags.");
  }

  for (const tagCode of uniqueTags) {
    const exists = COMPANION_TAGS.some(
      (tag) => tag.code === tagCode
    );

    if (!exists) {
      throw new Error(`Unknown companion tag: ${tagCode}`);
    }
  }

  await setCompanionTags(guildId, discordId, uniqueTags);
}
