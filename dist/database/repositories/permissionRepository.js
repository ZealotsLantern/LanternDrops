"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRolePermission = getRolePermission;
exports.getGuildPermissions = getGuildPermissions;
exports.setRolePermission = setRolePermission;
exports.removeRolePermission = removeRolePermission;
const db_1 = require("../db");
async function getRolePermission(guildId, roleId) {
    const result = await db_1.db.query(`
    SELECT
      guild_id,
      role_id,
      permission_group
    FROM staff_permissions
    WHERE guild_id = $1
      AND role_id = $2
    `, [guildId, roleId]);
    return result.rows[0] ?? null;
}
async function getGuildPermissions(guildId) {
    const result = await db_1.db.query(`
    SELECT
      guild_id,
      role_id,
      permission_group
    FROM staff_permissions
    WHERE guild_id = $1
    ORDER BY permission_group ASC, role_id ASC
    `, [guildId]);
    return result.rows;
}
async function setRolePermission(guildId, roleId, permissionGroup) {
    const client = await db_1.db.connect();
    try {
        await client.query("BEGIN");
        await client.query(`
      DELETE FROM staff_permissions
      WHERE guild_id = $1
        AND role_id = $2
      `, [guildId, roleId]);
        const result = await client.query(`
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
      `, [guildId, roleId, permissionGroup]);
        await client.query("COMMIT");
        return result.rows[0];
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
}
async function removeRolePermission(guildId, roleId) {
    const result = await db_1.db.query(`
    DELETE FROM staff_permissions
    WHERE guild_id = $1
      AND role_id = $2
    `, [guildId, roleId]);
    return (result.rowCount ?? 0) > 0;
}
