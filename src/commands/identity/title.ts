import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { TITLE_DEFINITIONS } from "../../modules/identity/identityConfig";
import { setEquippedTitle } from "../../modules/identity/titleService";

export const data = new SlashCommandBuilder()
  .setName("title")
  .setDescription("Equip one of your unlocked titles.")
  .addStringOption((option) =>
    option
      .setName("code")
      .setDescription("The title code to equip.")
      .setRequired(true)
  );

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

  const titleCode = interaction.options
    .getString("code", true)
    .trim()
    .toUpperCase();

  const title = TITLE_DEFINITIONS.find(
    (definition) => definition.code === titleCode
  );

  if (!title) {
    await interaction.reply({
      content: "🔥 I do not recognize that title.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  try {
    await setEquippedTitle(
      interaction.guild.id,
      interaction.user.id,
      titleCode
    );

    await interaction.reply({
      content:
        `🔥 Your title has been equipped.\n\n` +
        `**${title.name}**\n` +
        `_${title.description}_`,
      flags: MessageFlags.Ephemeral,
    });
  } catch {
    await interaction.reply({
      content:
        `🔥 You have not unlocked **${title.name}** yet.`,
      flags: MessageFlags.Ephemeral,
    });
  }
}
