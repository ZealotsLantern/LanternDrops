import { db } from "../db";

export type PermissionGroup = "founder" | "steward" | "moderator" | "member";

export type StaffPermission = {
  guild_id: string;
  role_id: string;
  permission_group: PermissionGroup;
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
    ORDER BY permission_group ASC, role_id ASC
    `,
    [guildId]
  );

  return result.rows;
}

export async function setRolePermission(
  guildId: string,
  roleId: string,
  permissionGroup: PermissionGroup
): Promise<StaffPermission> {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `
      DELETE FROM staff_permissions
      WHERE guild_id = $1
        AND role_id = $2
      `,
      [guildId, roleId]
    );

    const result = await client.query(
      `
      INSERT INTO staff_permissions (
        guild_id,
        role_id,
        permission_group
      )
      VALUES ($1, $2, $3)
      RETURNING
        guild_id,
        role_id,
        permission_group
      `,
      [guildId, roleId, permissionGroup]
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function removeRolePermission(
  guildId: string,
  roleId: string
): Promise<boolean> {
  const result = await db.query(
    `
    DELETE FROM staff_permissions
    WHERE guild_id = $1
      AND role_id = $2
    `,
    [guildId, roleId]
  );

  return (result.rowCount ?? 0) > 0;
}
