"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRolePermission = getRolePermission;
exports.getGuildPermissions = getGuildPermissions;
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
    `, [guildId]);
    return result.rows;
}
