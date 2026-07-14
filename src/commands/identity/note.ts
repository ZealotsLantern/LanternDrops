import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { setCampfireNote } from "../../modules/identity/identityService";

export const data = new SlashCommandBuilder()
  .setName("note")
  .setDescription("Update your campfire note.")
  .addStringOption((option) =>
    option
      .setName("text")
      .setDescription("A short note for fellow travelers.")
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

  const note = interaction.options
    .getString("text", true)
    .trim();

  if (note.length === 0) {
    await interaction.reply({
      content: "🔥 Please provide a note.",
flags: MessageFlags.Ephemeral,
    });

    return;
  }

  if (note.length > 80) {
    await interaction.reply({
      content: "🔥 Notes may be at most 80 characters.",
flags: MessageFlags.Ephemeral,
    });

    return;
  }

await setCampfireNote(
  interaction.client,
  interaction.guild.id,
  interaction.user.id,
  note
);

  await interaction.reply({
    content: `🔥 Your campfire note has been updated.\n\n"${note}"`,
flags: MessageFlags.Ephemeral,
  });
}
