import {
  ChatInputCommandInteraction,
  SlashCommandBuilder,
} from "discord.js";

import { getProfileData } from "../../modules/profile/profileData";
import { buildProfileViewModel } from "../../modules/profile/profileViewModel";
import { renderProfile } from "../../modules/profile/profileRenderer";
import { createSharePrompt } from "../../modules/sharing/sharePrompt";
import { CHANNELS } from "../../config/channels";

export const data = new SlashCommandBuilder()
  .setName("profile")
  .setDescription("View your community profile.");

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply("This command can only be used in a server.");
    return;
  }

  const profileData = await getProfileData(
    interaction.guild.id,
    interaction.user.id
  );

  if (!profileData) {
    await interaction.reply({
      content:
        "You do not have a profile yet. Send a message first to begin earning XP.",
      ephemeral: true,
    });
    return;
  }

  const viewModel = buildProfileViewModel(
    profileData,
    interaction.user.username
  );

  const embed = renderProfile(viewModel);

  await interaction.reply(
createSharePrompt(
  "profile",
  interaction.user.id,
  embed,
  CHANNELS.progression
)
  );
}
