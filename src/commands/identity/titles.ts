import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { TITLE_DEFINITIONS } from "../../modules/identity/identityConfig";
import { getUserTitles } from "../../modules/identity/titleService";

export const data = new SlashCommandBuilder()
  .setName("titles")
  .setDescription("View your unlocked titles.");

export async function execute(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used inside a server.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const unlockedTitleCodes = await getUserTitles(
    interaction.guild.id,
    interaction.user.id
  );

  if (unlockedTitleCodes.length === 0) {
    await interaction.reply({
      content:
        "🔥 You have not unlocked any titles yet.\n\n" +
        "Share your journey and campfire note to begin.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const titleLines = unlockedTitleCodes.map((titleCode) => {
    const title = TITLE_DEFINITIONS.find(
      (definition) => definition.code === titleCode
    );

    if (!title) {
      return `Unknown title: ${titleCode}`;
    }

    return (
      `**${title.name}**\n` +
      `${title.description}\n` +
      `Equip with: \`/title ${title.code}\``
    );
  });

  await interaction.reply({
    content:
      "🔥 **Your Titles**\n\n" +
      titleLines.join("\n\n"),
    flags: MessageFlags.Ephemeral,
  });
}
