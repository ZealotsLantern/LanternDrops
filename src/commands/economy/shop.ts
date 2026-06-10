import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { getActiveRewards } from "../../database/repositories/rewardRepository";

export const data = new SlashCommandBuilder()
  .setName("shop")
  .setDescription("View available Lumen rewards.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply("This command can only be used in a server.");
    return;
  }

  const rewards = await getActiveRewards(interaction.guild.id);

  if (rewards.length === 0) {
    await interaction.reply({
      content: "The reward shop is currently empty.",
      ephemeral: true
    });
    return;
  }

  const rewardList = rewards
    .map((reward) => {
      const cooldown = reward.cooldown_days
        ? `\nCooldown: ${reward.cooldown_days} days`
        : "";

      return (
        `🎁 **${reward.name}**\n` +
        `Code: \`${reward.code}\`\n` +
        `Cost: **${reward.cost_lumens} Lumens**\n` +
        `${reward.description ?? "No description."}` +
        cooldown
      );
    })
    .join("\n\n");

  await interaction.reply({
    content: `🏮 **Lumen Reward Shop**\n\n${rewardList}`,
    ephemeral: true
  });
}
