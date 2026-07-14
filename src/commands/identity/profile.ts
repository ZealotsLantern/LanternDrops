import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import { getOrCreateIdentity } from "../../modules/identity/identityService";
import { buildProfileView } from "../../modules/identity/profileBuilder";
import { buildIdentityProfileEmbed } from "../../utils/embeds/identityProfileEmbed";

export const data = new SlashCommandBuilder()
  .setName("profile")
  .setDescription("View a traveler's profile.")
  .addUserOption((option) =>
    option
      .setName("traveler")
      .setDescription("The traveler to view.")
      .setRequired(false)
  )
  .addBooleanOption((option) =>
    option
      .setName("share")
      .setDescription("Share your own profile publicly.")
      .setRequired(false)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used inside a server.",
    });

    return;
  }

  const targetUser =
    interaction.options.getUser("traveler") ?? interaction.user;

  const identity = await getOrCreateIdentity(
    interaction.guild.id,
    targetUser.id
  );

const profileView = await buildProfileView(
  interaction.guild.id,
  targetUser.id,
  identity
);

  const embed = buildIdentityProfileEmbed(
    targetUser,
    profileView
  );

const wantsToShare =
  interaction.options.getBoolean("share") ?? false;

const isViewingSelf =
  targetUser.id === interaction.user.id;

const shouldBePublic =
  wantsToShare && isViewingSelf;

await interaction.reply({
  embeds: [embed],
  flags: shouldBePublic
    ? undefined
    : MessageFlags.Ephemeral,
});
}
