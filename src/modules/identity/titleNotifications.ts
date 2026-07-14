import { Client } from "discord.js";
import { TITLE_DEFINITIONS } from "./identityConfig";
import { buildTitleUnlockedEmbed } from "./titleNotificationEmbed";

export async function notifyTitleUnlocked(
  client: Client,
  discordId: string,
  titleCode: string
): Promise<void> {
  const title = TITLE_DEFINITIONS.find(
    (definition) => definition.code === titleCode
  );

  if (!title) {
    return;
  }

  try {
    const user = await client.users.fetch(discordId);

await user.send({
  embeds: [
    buildTitleUnlockedEmbed(
      title.name,
      title.description
    ),
  ],
});
  } catch (error) {
    console.warn(
      `Could not send title unlock DM to ${discordId}:`,
      error
    );
  }
}
