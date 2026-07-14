import { grantTitle } from "./titleService";

export async function grantFirstLightTitle(
  guildId: string,
  discordId: string
): Promise<boolean> {
  return grantTitle(
    guildId,
    discordId,
    "FIRST_LIGHT",
    "LEVEL"
  );
}
