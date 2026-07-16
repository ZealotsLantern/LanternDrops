import {
  ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  Role,
  SlashCommandBuilder,
} from "discord.js";

import {
  getGuildLoreRolePermissions,
  isLoreRole,
  LoreRole,
  removeLoreRolePermission,
  setLoreRolePermission,
} from "../../database/repositories/loreRolePermissionRepository";

export const data = new SlashCommandBuilder()
  .setName("lore-role")
  .setDescription("Manage Lore Case gameplay role permissions.")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addSubcommand((subcommand) =>
    subcommand
      .setName("set")
      .setDescription("Assign a lore gameplay role to a Discord role.")
      .addRoleOption((option) =>
        option
          .setName("role")
          .setDescription("The Discord role to authorize.")
          .setRequired(true)
      )
      .addStringOption((option) =>
        option
          .setName("lore_role")
          .setDescription("The lore gameplay role.")
          .setRequired(true)
          .addChoices(
            { name: "Wanderer", value: "wanderer" },
            { name: "Seeker", value: "seeker" },
            { name: "Wayfarer", value: "wayfarer" },
            { name: "Chronicler", value: "chronicler" },
            { name: "Scholar", value: "scholar" },
            { name: "Steward", value: "steward" },
            { name: "Bard", value: "bard" },
            { name: "Hearthkeeper", value: "hearthkeeper" },
            { name: "Watcher", value: "watcher" }
          )
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("list")
      .setDescription("List configured lore gameplay roles.")
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("remove")
      .setDescription("Remove a lore gameplay role from a Discord role.")
      .addRoleOption((option) =>
        option
          .setName("role")
          .setDescription("The Discord role to remove.")
          .setRequired(true)
      )
      .addStringOption((option) =>
        option
          .setName("lore_role")
          .setDescription("The lore gameplay role to remove.")
          .setRequired(true)
          .addChoices(
            { name: "Wanderer", value: "wanderer" },
            { name: "Seeker", value: "seeker" },
            { name: "Wayfarer", value: "wayfarer" },
            { name: "Chronicler", value: "chronicler" },
            { name: "Scholar", value: "scholar" },
            { name: "Steward", value: "steward" },
            { name: "Bard", value: "bard" },
            { name: "Hearthkeeper", value: "hearthkeeper" },
            { name: "Watcher", value: "watcher" }
          )
      )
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
    if (subcommand === "set") {
      await handleSet(interaction);
      return;
    }

    if (subcommand === "list") {
      await handleList(interaction);
      return;
    }

    if (subcommand === "remove") {
      await handleRemove(interaction);
      return;
    }

    await interaction.reply({
      content: "Unknown lore role command.",
      flags: MessageFlags.Ephemeral,
    });
  } catch (error) {
    console.error("Lore role command failed:", error);

    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: "Something went wrong while managing lore role permissions.",
        flags: MessageFlags.Ephemeral,
      });
    }
  }
}

async function handleSet(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const role = interaction.options.getRole("role", true) as Role;
  const rawLoreRole = interaction.options.getString("lore_role", true);

  if (!isLoreRole(rawLoreRole)) {
    await interaction.reply({
      content: "Invalid lore role.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const loreRole: LoreRole = rawLoreRole;

  const permission = await setLoreRolePermission(
    interaction.guild.id,
    role.id,
    loreRole
  );

  await interaction.reply({
    content:
      `📜 Lore role permission updated.\n\n` +
      `Discord Role: <@&${permission.role_id}>\n` +
      `Lore Role: \`${permission.lore_role}\``,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleList(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const permissions = await getGuildLoreRolePermissions(interaction.guild.id);

  if (permissions.length === 0) {
    await interaction.reply({
      content: "No lore gameplay roles are configured yet.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const lines = permissions.map(
    (permission) =>
      `• <@&${permission.role_id}> — \`${permission.lore_role}\``
  );

  await interaction.reply({
    content: `📜 **Configured Lore Gameplay Roles**\n\n${lines.join("\n")}`,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleRemove(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const role = interaction.options.getRole("role", true) as Role;
  const rawLoreRole = interaction.options.getString("lore_role", true);

  if (!isLoreRole(rawLoreRole)) {
    await interaction.reply({
      content: "Invalid lore role.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const removed = await removeLoreRolePermission(
    interaction.guild.id,
    role.id,
    rawLoreRole
  );

  await interaction.reply({
    content: removed
      ? `📜 Removed \`${rawLoreRole}\` permission from <@&${role.id}>.`
      : `No \`${rawLoreRole}\` permission was configured for <@&${role.id}>.`,
    flags: MessageFlags.Ephemeral,
  });
}
