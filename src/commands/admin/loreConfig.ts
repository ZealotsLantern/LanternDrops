import {
  ChannelType,
  ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import {
  clearLoreCasesChannelId,
  clearLoreDiscoveryThreadId,
  getGuildLoreConfig,
  setLoreCasesChannelId,
  setLoreDiscoveryThreadId,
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
          .addChannelTypes(
            ChannelType.GuildText,
            ChannelType.GuildForum
          )
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("set-discovery-thread")
      .setDescription("Set the permanent Seeker's Discovery Desk thread.")
      .addChannelOption((option) =>
        option
          .setName("thread")
          .setDescription("The forum post used for new Lore Case discoveries.")
          .setRequired(true)
          .addChannelTypes(ChannelType.PublicThread)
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
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("clear-discovery-thread")
      .setDescription("Clear the configured Seeker's Discovery Desk.")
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

    if (subcommand === "set-discovery-thread") {
      await handleSetDiscoveryThread(interaction);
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

    if (subcommand === "clear-discovery-thread") {
      await handleClearDiscoveryThread(interaction);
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
        content:
          "Something went wrong while managing Lore Case configuration.",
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
      content:
        "Lore Case updates must be posted to a text channel or forum channel.",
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

async function handleSetDiscoveryThread(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    return;
  }

const selectedThread = interaction.options.getChannel("thread", true);

const thread = await interaction.guild.channels.fetch(
  selectedThread.id
);

if (!thread || thread.type !== ChannelType.PublicThread) {
  await interaction.reply({
    content:
      "The Seeker's Discovery Desk must be a public forum post.",
    flags: MessageFlags.Ephemeral,
  });

  return;
}

  const config = await getGuildLoreConfig(interaction.guild.id);

  if (!config?.lore_cases_channel_id) {
    await interaction.reply({
      content:
        "Configure the Lore Cases forum before configuring the Discovery Desk.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const casesChannel = await interaction.guild.channels.fetch(
    config.lore_cases_channel_id
  );

  if (!casesChannel || casesChannel.type !== ChannelType.GuildForum) {
    await interaction.reply({
      content:
        "The configured Lore Case channel must be a forum before a Discovery Desk can be assigned.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  if (thread.parentId !== casesChannel.id) {
    await interaction.reply({
      content:
        `The Discovery Desk must belong to the configured Lore Cases forum.\n\n` +
        `Configured forum: <#${casesChannel.id}>`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const updatedConfig = await setLoreDiscoveryThreadId(
    interaction.guild.id,
    thread.id
  );

  await interaction.reply({
    content:
      `🔎 Seeker's Discovery Desk configured.\n\n` +
      `Discovery Desk: <#${updatedConfig.discovery_thread_id}>\n` +
      `Lore Cases forum: <#${updatedConfig.lore_cases_channel_id}>`,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleView(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const config = await getGuildLoreConfig(interaction.guild.id);

  const casesChannel = config?.lore_cases_channel_id
    ? `<#${config.lore_cases_channel_id}>`
    : "Not configured";

  const discoveryThread = config?.discovery_thread_id
    ? `<#${config.discovery_thread_id}>`
    : "Not configured";

  await interaction.reply({
    content:
      `📜 **Lore Case Configuration**\n\n` +
      `Lore Cases channel: ${casesChannel}\n` +
      `Seeker's Discovery Desk: ${discoveryThread}`,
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
    content:
      "📜 Lore Case update channel cleared. The Discovery Desk configuration was not changed.",
    flags: MessageFlags.Ephemeral,
  });
}

async function handleClearDiscoveryThread(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    return;
  }

  await clearLoreDiscoveryThreadId(interaction.guild.id);

  await interaction.reply({
    content: "🔎 Seeker's Discovery Desk configuration cleared.",
    flags: MessageFlags.Ephemeral,
  });
}
