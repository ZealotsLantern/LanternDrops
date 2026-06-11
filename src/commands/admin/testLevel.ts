import {
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { checkLevelMilestones } from "../../modules/achievements/achievementTracker";

export const data = new SlashCommandBuilder()
  .setName("test-level")
  .setDescription("Admin test: check level milestone achievements for yourself.")
  .addIntegerOption((option) =>
    option
      .setName("level")
      .setDescription("Level to test")
      .setRequired(true)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used in a server.",
      ephemeral: true,
    });
    return;
  }

  const level = interaction.options.getInteger("level", true);

  await checkLevelMilestones(
    interaction.guild.id,
    interaction.user.id,
    level
  );

  await interaction.reply({
    content: `✅ Level milestone test ran for level ${level}.`,
    ephemeral: true,
  });
}
