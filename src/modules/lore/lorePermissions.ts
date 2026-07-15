import { GuildMember } from "discord.js";
import {
  getGuildLoreRolePermissions,
  LoreRole,
} from "../../database/repositories/loreRolePermissionRepository";

export async function canPerformLoreAction(
  guildId: string,
  member: GuildMember,
  allowedLoreRoles: LoreRole[]
): Promise<boolean> {
  if (member.permissions.has("Administrator")) {
    return true;
  }

  const permissions = await getGuildLoreRolePermissions(guildId);
  const memberRoleIds = new Set(member.roles.cache.map((role) => role.id));

  return permissions.some((permission) => {
    return (
      memberRoleIds.has(permission.role_id) &&
      allowedLoreRoles.includes(permission.lore_role)
    );
  });
}

export async function canPerformWatcherLoreAction(
  guildId: string,
  member: GuildMember
): Promise<boolean> {
  return canPerformLoreAction(guildId, member, ["watcher"]);
}

/**
 * Temporary compatibility wrapper for the older /lore command implementation.
 *
 * This intentionally limits old relay checks to Watcher/Admin until lore.ts
 * is patched with command-specific role checks.
 */
export async function canManageLoreRelay(
  guildId: string,
  member: GuildMember
): Promise<boolean> {
  return canPerformWatcherLoreAction(guildId, member);
}

/**
 * Temporary compatibility wrapper for the older /lore command implementation.
 */
export async function canCloseLoreCase(
  guildId: string,
  member: GuildMember
): Promise<boolean> {
  return canPerformWatcherLoreAction(guildId, member);
}
