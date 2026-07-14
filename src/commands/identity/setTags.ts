import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import {
  COMPANION_TAGS,
} from "../../modules/identity/identityConfig";

import {
  updateUserCompanionTags,
} from "../../modules/identity/tagService";

export const data = new SlashCommandBuilder()
  .setName("set-tags")
  .setDescription(
    "Choose up to three companion tags."
  )
  .addStringOption((option) =>
    option
      .setName("tag1")
      .setDescription("First tag")
      .setRequired(true)
  )
  .addStringOption((option) =>
    option
      .setName("tag2")
      .setDescription("Second tag")
      .setRequired(false)
  )
  .addStringOption((option) =>
    option
      .setName("tag3")
      .setDescription("Third tag")
      .setRequired(false)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    await interaction.reply({
      content:
        "This command can only be used inside a server.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const tagCodes = [
    interaction.options.getString("tag1", true),
    interaction.options.getString("tag2"),
    interaction.options.getString("tag3"),
  ]
    .filter(Boolean)
    .map((tag) => tag!.trim().toUpperCase());

  try {
    await updateUserCompanionTags(
      interaction.guild.id,
      interaction.user.id,
      tagCodes
    );

    const tagLabels = tagCodes.map(
      (tagCode) =>
        COMPANION_TAGS.find(
          (tag) => tag.code === tagCode
        )?.label ?? tagCode
    );

    await interaction.reply({
      content:
        "🔥 Your companion tags have been updated.\n\n" +
        tagLabels.join("\n"),
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    await interaction.reply({
      content:
        error instanceof Error
          ? `🔥 ${error.message}`
          : "🔥 Unable to update companion tags.",
      flags: MessageFlags.Ephemeral,
    });
  }
}
