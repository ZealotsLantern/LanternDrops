import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { COMPANION_TAGS } from "../../modules/identity/identityConfig";
import { getUserCompanionTags } from "../../modules/identity/tagService";

export const data = new SlashCommandBuilder()
  .setName("tags")
  .setDescription("View available companion tags.");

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

  const selectedTags = await getUserCompanionTags(
    interaction.guild.id,
    interaction.user.id
  );

  const tagLines = COMPANION_TAGS.map((tag) => {
    const selected = selectedTags.includes(tag.code)
      ? "✅ "
      : "";

    return (
      `${selected}**${tag.label}**\n` +
      `${tag.description}\n` +
      `Code: \`${tag.code}\``
    );
  });

  await interaction.reply({
    content:
      "🔥 **Companion Tags**\n\n" +
      "Choose up to 3 tags that describe how you like to share the campfire.\n\n" +
      tagLines.join("\n\n"),
    flags: MessageFlags.Ephemeral,
  });
}
