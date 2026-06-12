import {
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { CHANNELS } from "../../config/channels";
import { renderLevelUp } from "../../modules/profile/levelUpRenderer";
import { sendSharePromptDM } from "../../modules/sharing/shareDelivery";

export const data = new SlashCommandBuilder()
  .setName("test-levelup")
  .setDescription("Admin test: send yourself a level-up share prompt.")
  .addIntegerOption((option) =>
    option
      .setName("level")
      .setDescription("Level to display")
      .setRequired(true)
  )
  .addStringOption((option) =>
    option
      .setName("title")
      .setDescription("Title to display")
      .setRequired(false)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction: ChatInputCommandInteraction) {
  const level = interaction.options.getInteger("level", true);
  const title = interaction.options.getString("title") ?? "Wanderer";

  const embed = renderLevelUp(
    interaction.user.username,
    level,
    title
  );

  await sendSharePromptDM(
    interaction.user,
    "level",
    embed,
    CHANNELS.progression
  );

  await interaction.reply({
    content: `✅ Level-up test sent. Check your DMs.`,
    ephemeral: true,
  });
}
