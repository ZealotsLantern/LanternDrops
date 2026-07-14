import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { setCurrentJourney } from "../../modules/identity/identityService";

export const data = new SlashCommandBuilder()
  .setName("journey")
  .setDescription("Update your current journey.")
  .addStringOption((option) =>
    option
      .setName("text")
      .setDescription("What are you up to?")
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

  const journey = interaction.options
    .getString("text", true)
    .trim();

  if (journey.length === 0) {
    await interaction.reply({
      content: "🔥 Please provide a journey.",
flags: MessageFlags.Ephemeral,
    });

    return;
  }

  if (journey.length > 120) {
    await interaction.reply({
      content: "🔥 Journeys may be at most 120 characters.",
flags: MessageFlags.Ephemeral,
    });

    return;
  }

await setCurrentJourney(
  interaction.client,
  interaction.guild.id,
  interaction.user.id,
  journey
);

  await interaction.reply({
    content:
      `🔥 Your current journey has been updated.\n\n"${journey}"`,
flags: MessageFlags.Ephemeral,
  });
}
