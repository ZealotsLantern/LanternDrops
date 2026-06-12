import {
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  SlashCommandBuilder,
  TextChannel,
} from "discord.js";

import { incrementAchievementProgress } from "../../modules/achievements/achievementProgress";
import { notifyAchievement } from "../../modules/achievements/achievementNotifier";

export const data = new SlashCommandBuilder()
  .setName("test-progress")
  .setDescription("Admin test: increment achievement progress for yourself.")
  .addStringOption((option) =>
    option
      .setName("code")
      .setDescription("Achievement code to progress")
      .setRequired(true)
  )
  .addIntegerOption((option) =>
    option
      .setName("amount")
      .setDescription("Progress amount to add")
      .setRequired(true)
  )
  .addIntegerOption((option) =>
    option
      .setName("target")
      .setDescription("Target amount required to unlock")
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

  const code = interaction.options.getString("code", true);
  const amount = interaction.options.getInteger("amount", true);
  const target = interaction.options.getInteger("target", true);

  const achievement = await incrementAchievementProgress(
    interaction.guild.id,
    interaction.user.id,
    code,
    amount,
    target
  );

  if (achievement) {

if (interaction.channel instanceof TextChannel) {
  await notifyAchievement(
    interaction.channel,
    achievement,
    interaction.user
  );
}

    await interaction.reply({
      content:
        `✅ Progress test completed and achievement unlocked:\n\n` +
        `🏆 **${achievement.name}**\n` +
        `${achievement.description}\n\n` +
        `+${achievement.xp_reward} XP\n` +
        `+${achievement.lumens_reward} Lumens`,
      ephemeral: true,
    });
    return;
  }

  await interaction.reply({
    content: `✅ Progress added: \`${amount}\` toward \`${code}\`. No unlock yet.`,
    ephemeral: true,
  });
}
