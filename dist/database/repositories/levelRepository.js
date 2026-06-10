"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTitleForLevel = getTitleForLevel;
exports.getAllLevelTitles = getAllLevelTitles;
const db_1 = require("../db");
async function getTitleForLevel(guildId, level) {
    const result = await db_1.db.query(`
    SELECT guild_id, level, title
    FROM level_titles
    WHERE guild_id = $1
      AND level <= $2
    ORDER BY level DESC
    LIMIT 1
    `, [guildId, level]);
    return result.rows[0] ?? null;
}
async function getAllLevelTitles(guildId) {
    const result = await db_1.db.query(`
    SELECT guild_id, level, title
    FROM level_titles
    WHERE guild_id = $1
    ORDER BY level ASC
    `, [guildId]);
    return result.rows;
}
