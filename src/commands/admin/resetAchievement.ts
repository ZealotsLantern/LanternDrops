import {
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { db } from "../../database/db";

export const data = new SlashCommandBuilder()
  .setName("reset-achievement")
  .setDescription("Admin test: reset one of your achievements.")
  .addStringOption((option) =>
    option
      .setName("code")
      .setDescription("Achievement code to reset")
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

  await db.query(
    `
    DELETE FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `,
    [interaction.guild.id, interaction.user.id, code]
  );

  await db.query(
    `
    DELETE FROM achievement_progress
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `,
    [interaction.guild.id, interaction.user.id, code]
  );

  await interaction.reply({
    content: `♻️ Reset achievement/progress for \`${code}\`.`,
    ephemeral: true,
  });
}
