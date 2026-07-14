import { UserIdentity } from "./identityRepository";
import {
  COMPANION_TAGS,
  TITLE_DEFINITIONS,
} from "./identityConfig";
import { getUserCompanionTags } from "./tagService";

export interface ProfileView {
  title: string | null;
  currentJourney: string | null;
  campfireNote: string | null;
  companionTags: string[];
}

export async function buildProfileView(
  guildId: string,
  discordId: string,
  identity: UserIdentity
): Promise<ProfileView> {
  const titleName =
    TITLE_DEFINITIONS.find(
      (title) => title.code === identity.equippedTitleCode
    )?.name ?? null;

  const companionTagCodes = await getUserCompanionTags(
    guildId,
    discordId
  );

  const companionTags = companionTagCodes.map(
    (tagCode) =>
      COMPANION_TAGS.find((tag) => tag.code === tagCode)
        ?.label ?? tagCode
  );

  return {
    title: titleName,
    currentJourney: identity.currentJourney,
    campfireNote: identity.campfireNote,
    companionTags,
  };
}
