import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";
import { getUserLumens } from "../../database/repositories/userRepository";

export const data = new SlashCommandBuilder()
  .setName("balance")
  .setDescription("Check your Lumen balance.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply("This command can only be used in a server.");
    return;
  }

  const lumens = await getUserLumens(
    interaction.guild.id,
    interaction.user.id
  );

  await interaction.reply({
    content: `🏮 ${interaction.user.username}, you have **${lumens} Lumens**.`,
    ephemeral: true
  });
}
