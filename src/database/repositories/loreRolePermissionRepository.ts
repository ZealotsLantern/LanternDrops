import { db } from "../db";

export const LORE_ROLES = [
  "wanderer",
  "seeker",
  "wayfarer",
  "chronicler",
  "scholar",
  "steward",
  "bard",
  "hearthkeeper",
  "watcher",
] as const;

export type LoreRole = (typeof LORE_ROLES)[number];

export type LoreRolePermission = {
  id: string;
  guild_id: string;
  role_id: string;
  lore_role: LoreRole;
  created_at: Date;
};

export function isLoreRole(value: string): value is LoreRole {
  return LORE_ROLES.includes(value as LoreRole);
}

export async function getGuildLoreRolePermissions(
  guildId: string
): Promise<LoreRolePermission[]> {
  const result = await db.query(
    `
    SELECT
      id,
      guild_id,
      role_id,
      lore_role,
      created_at
    FROM lore_role_permissions
    WHERE guild_id = $1
    ORDER BY lore_role ASC, role_id ASC
    `,
    [guildId]
  );

  return result.rows.map(mapLoreRolePermission);
}

export async function setLoreRolePermission(
  guildId: string,
  roleId: string,
  loreRole: LoreRole
): Promise<LoreRolePermission> {
  const result = await db.query(
    `
    INSERT INTO lore_role_permissions (
      guild_id,
      role_id,
      lore_role
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (guild_id, role_id, lore_role)
    DO UPDATE SET lore_role = EXCLUDED.lore_role
    RETURNING
      id,
      guild_id,
      role_id,
      lore_role,
      created_at
    `,
    [guildId, roleId, loreRole]
  );

  return mapLoreRolePermission(result.rows[0]);
}

export async function removeLoreRolePermission(
  guildId: string,
  roleId: string,
  loreRole: LoreRole
): Promise<boolean> {
  const result = await db.query(
    `
    DELETE FROM lore_role_permissions
    WHERE guild_id = $1
      AND role_id = $2
      AND lore_role = $3
    `,
    [guildId, roleId, loreRole]
  );

  return (result.rowCount ?? 0) > 0;
}

function mapLoreRolePermission(row: any): LoreRolePermission {
  return {
    id: String(row.id),
    guild_id: row.guild_id,
    role_id: row.role_id,
    lore_role: row.lore_role,
    created_at: row.created_at,
  };
}
