import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { getUser } from "../../database/repositories/userRepository";
import { getTitleForLevel } from "../../database/repositories/levelRepository";

export const data = new SlashCommandBuilder()
  .setName("profile")
  .setDescription("View your community profile.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply("This command can only be used in a server.");
    return;
  }

  const user = await getUser(interaction.guild.id, interaction.user.id);

  if (!user) {
    await interaction.reply({
      content: "You do not have a profile yet. Send a message first to begin earning XP.",
      ephemeral: true
    });
    return;
  }

  const title = await getTitleForLevel(interaction.guild.id, user.level);

  await interaction.reply({
    content:
      `🏮 **${interaction.user.username}'s Profile**\n\n` +
      `**Title:** ${title?.title ?? "Wanderer"}\n` +
      `**Level:** ${user.level}\n` +
      `**XP:** ${user.xp}\n` +
      `**Lumens:** ${user.lumens}\n` +
      `**Reputation:** ${user.reputation}`,
    ephemeral: true
  });
}
