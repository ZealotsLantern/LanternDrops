import {
  ChatInputCommandInteraction,
  MessageFlags,
  PermissionFlagsBits,
  Role,
  SlashCommandBuilder,
} from "discord.js";

import {
  getGuildPermissions,
  PermissionGroup,
  removeRolePermission,
  setRolePermission,
} from "../../database/repositories/permissionRepository";

export const data = new SlashCommandBuilder()
  .setName("staff-permission")
  .setDescription("Manage Lantern Bot staff permission roles.")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addSubcommand((subcommand) =>
    subcommand
      .setName("set")
      .setDescription("Assign a bot permission group to a Discord role.")
      .addRoleOption((option) =>
        option
          .setName("role")
          .setDescription("The Discord role to authorize.")
          .setRequired(true)
      )
      .addStringOption((option) =>
        option
          .setName("group")
          .setDescription("The bot permission group.")
          .setRequired(true)
          .addChoices(
            { name: "Founder", value: "founder" },
            { name: "Steward", value: "steward" },
            { name: "Moderator", value: "moderator" },
            { name: "Member", value: "member" }
          )
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("list")
      .setDescription("List configured staff permission roles.")
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("remove")
      .setDescription("Remove a bot permission group from a Discord role.")
      .addRoleOption((option) =>
        option
          .setName("role")
          .setDescription("The Discord role to remove.")
          .setRequired(true)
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
    content: "Unknown staff permission command.",
    flags: MessageFlags.Ephemeral,
  });
}

async function handleSet(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const role = interaction.options.getRole("role", true) as Role;
  const group = interaction.options.getString("group", true) as PermissionGroup;

  const permission = await setRolePermission(
    interaction.guild.id,
    role.id,
    group
  );

  await interaction.reply({
    content:
      `🛡️ Staff permission updated.\n\n` +
      `Role: <@&${permission.role_id}>\n` +
      `Group: \`${permission.permission_group}\``,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleList(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const permissions = await getGuildPermissions(interaction.guild.id);

  if (permissions.length === 0) {
    await interaction.reply({
      content: "No staff permission roles are configured yet.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const lines = permissions.map(
    (permission) =>
      `• <@&${permission.role_id}> — \`${permission.permission_group}\``
  );

  await interaction.reply({
    content: `🛡️ **Configured Staff Permissions**\n\n${lines.join("\n")}`,
    flags: MessageFlags.Ephemeral,
  });
}

async function handleRemove(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const role = interaction.options.getRole("role", true) as Role;

  const removed = await removeRolePermission(interaction.guild.id, role.id);

  await interaction.reply({
    content: removed
      ? `🛡️ Removed staff permission from <@&${role.id}>.`
      : `No staff permission was configured for <@&${role.id}>.`,
    flags: MessageFlags.Ephemeral,
  });
}
