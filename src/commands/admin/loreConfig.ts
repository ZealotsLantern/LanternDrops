import {
  ChannelType,
  ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import {
  clearLoreCasesChannelId,
  getGuildLoreConfig,
  setLoreCasesChannelId,
} from "../../database/repositories/loreConfigRepository";

export const data = new SlashCommandBuilder()
  .setName("lore-config")
  .setDescription("Manage Lore Case server configuration.")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addSubcommand((subcommand) =>
    subcommand
      .setName("set-cases-channel")
      .setDescription("Set the channel where Lore Case updates are posted.")
      .addChannelOption((option) =>
        option
          .setName("channel")
          .setDescription("The channel for Lore Case updates.")
          .setRequired(true)
          .addChannelTypes(ChannelType.GuildText, ChannelType.GuildForum)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("view")
      .setDescription("View current Lore Case configuration.")
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("clear-cases-channel")
      .setDescription("Clear the configured Lore Case update channel.")
  );

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used inside a server.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const subcommand = interaction.options.getSubcommand();

  try {
    if (subcommand === "set-cases-channel") {
      await handleSetCasesChannel(interaction);
      return;
    }

    if (subcommand === "view") {
      await handleView(interaction);
      return;
    }

    if (subcommand === "clear-cases-channel") {
      await handleClearCasesChannel(interaction);
      return;
    }

    await interaction.reply({
      content: "Unknown lore config command.",
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    console.error("Lore config command failed:", error);

    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: "Something went wrong while managing Lore Case configuration.",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
}

async function handleSetCasesChannel(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    return;
  }

  const channel = interaction.options.getChannel("channel", true);

if (
  channel.type !== ChannelType.GuildText &&
  channel.type !== ChannelType.GuildForum
) {
  await interaction.reply({
    content: "Lore Case updates must be posted to a text channel or forum channel.",
    flags: MessageFlags.Ephemeral,
  });

  return;
}

  const config = await setLoreCasesChannelId(
    interaction.guild.id,
    channel.id
  );

  await interaction.reply({
    content:
      `📜 Lore Case update channel configured.\n\n` +
      `Channel: <#${config.lore_cases_channel_id}>`,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleView(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const config = await getGuildLoreConfig(interaction.guild.id);

  await interaction.reply({
    content: config?.lore_cases_channel_id
      ? `📜 Lore Case update channel: <#${config.lore_cases_channel_id}>`
      : "No Lore Case update channel is configured yet.",
    flags: MessageFlags.Ephemeral,
  });
}

async function handleClearCasesChannel(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    return;
  }

  await clearLoreCasesChannelId(interaction.guild.id);

  await interaction.reply({
    content: "📜 Lore Case update channel cleared.",
    flags: MessageFlags.Ephemeral,
  });
}
