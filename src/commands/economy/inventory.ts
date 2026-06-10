import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { getUserRedemptions } from "../../database/repositories/redemptionRepository";

export const data = new SlashCommandBuilder()
  .setName("inventory")
  .setDescription("View your redeemed rewards.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply("This command can only be used in a server.");
    return;
  }

  const redemptions = await getUserRedemptions(
    interaction.guild.id,
    interaction.user.id
  );

  if (redemptions.length === 0) {
    await interaction.reply({
      content: "Your inventory is empty.",
      ephemeral: true
    });

    return;
  }

  const list = redemptions
    .map(
      (item) =>
        `🎁 **${item.reward_code}**\n` +
        `Status: **${item.status}**\n` +
        `Cost: ${item.cost_lumens} Lumens`
    )
    .join("\n\n");

  await interaction.reply({
    content:
      `🏮 **${interaction.user.username}'s Inventory**\n\n${list}`,
    ephemeral: true
  });
}
