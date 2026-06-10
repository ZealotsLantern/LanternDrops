import {
  SlashCommandBuilder,
  ChatInputCommandInteraction
} from "discord.js";

import { getRewardByCode } from "../../database/repositories/rewardRepository";
import {
  getUserLumens,
  removeLumens
} from "../../database/repositories/userRepository";
import { createRedemption } from "../../database/repositories/redemptionRepository";

export const data = new SlashCommandBuilder()
  .setName("redeem")
  .setDescription("Redeem a reward.")
  .addStringOption(option =>
    option
      .setName("code")
      .setDescription("Reward code")
      .setRequired(true)
  );

export async function execute(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used in a server.",
      ephemeral: true
    });

    return;
  }

  const rewardCode = interaction.options
    .getString("code", true)
    .toUpperCase();

  const reward = await getRewardByCode(
    interaction.guild.id,
    rewardCode
  );

  if (!reward) {
    await interaction.reply({
      content: "Reward not found.",
      ephemeral: true
    });

    return;
  }

  const currentLumens = await getUserLumens(
    interaction.guild.id,
    interaction.user.id
  );

  if (currentLumens < reward.cost_lumens) {
    await interaction.reply({
      content:
        `You need ${reward.cost_lumens} Lumens to redeem ` +
        `${reward.name}.`,
      ephemeral: true
    });

    return;
  }

  await removeLumens(
    interaction.guild.id,
    interaction.user.id,
    reward.cost_lumens
  );

  await createRedemption(
    interaction.guild.id,
    interaction.user.id,
    reward.code,
    reward.cost_lumens
  );

  await interaction.reply({
    content:
      `🎉 Redemption Successful!\n\n` +
      `Reward: **${reward.name}**\n` +
      `Cost: **${reward.cost_lumens} Lumens**\n` +
      `Status: **Pending**`,
    ephemeral: true
  });
}
