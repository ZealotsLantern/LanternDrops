import { db } from "../db";

export type StaffPermission = {
  guild_id: string;
  role_id: string;
  permission_group: "founder" | "steward" | "moderator" | "member";
};

export async function getRolePermission(
  guildId: string,
  roleId: string
): Promise<StaffPermission | null> {
  const result = await db.query(
    `
    SELECT
      guild_id,
      role_id,
      permission_group
    FROM staff_permissions
    WHERE guild_id = $1
      AND role_id = $2
    `,
    [guildId, roleId]
  );

  return result.rows[0] ?? null;
}

export async function getGuildPermissions(
  guildId: string
): Promise<StaffPermission[]> {
  const result = await db.query(
    `
    SELECT
      guild_id,
      role_id,
      permission_group
    FROM staff_permissions
    WHERE guild_id = $1
    `,
    [guildId]
  );

  return result.rows;
}
