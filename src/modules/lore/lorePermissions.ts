import { GuildMember } from "discord.js";
import { getGuildPermissions } from "../../database/repositories/permissionRepository";

type PermissionGroup = "founder" | "steward" | "moderator" | "member";

const LORE_RELAY_GROUPS: PermissionGroup[] = [
  "founder",
  "steward",
  "moderator",
];

const LORE_CLOSE_GROUPS: PermissionGroup[] = [
  "founder",
  "steward",
  "moderator",
];

export async function canManageLoreRelay(
  guildId: string,
  member: GuildMember
): Promise<boolean> {
  return memberHasPermissionGroup(guildId, member, LORE_RELAY_GROUPS);
}

export async function canCloseLoreCase(
  guildId: string,
  member: GuildMember
): Promise<boolean> {
  return memberHasPermissionGroup(guildId, member, LORE_CLOSE_GROUPS);
}

async function memberHasPermissionGroup(
  guildId: string,
  member: GuildMember,
  allowedGroups: PermissionGroup[]
): Promise<boolean> {
  if (member.permissions.has("Administrator")) {
    return true;
  }

  const guildPermissions = await getGuildPermissions(guildId);

  const memberRoleIds = new Set(member.roles.cache.map((role) => role.id));

  return guildPermissions.some((permission) => {
    return (
      memberRoleIds.has(permission.role_id) &&
      allowedGroups.includes(permission.permission_group)
    );
  });
}
