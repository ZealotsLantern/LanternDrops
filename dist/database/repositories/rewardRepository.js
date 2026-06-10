"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActiveRewards = getActiveRewards;
exports.getRewardByCode = getRewardByCode;
exports.removeLumens = removeLumens;
const db_1 = require("../db");
async function getActiveRewards(guildId) {
    const result = await db_1.db.query(`
    SELECT
      code,
      name,
      description,
      cost_lumens,
      cooldown_days
    FROM reward_items
    WHERE guild_id = $1
      AND is_active = true
    ORDER BY cost_lumens ASC
    `, [guildId]);
    return result.rows;
}
async function getRewardByCode(guildId, code) {
    const result = await db_1.db.query(`
    SELECT *
    FROM reward_items
    WHERE guild_id = $1
      AND code = $2
      AND is_active = true
    `, [guildId, code]);
    return result.rows[0] ?? null;
}
async function removeLumens(guildId, discordId, amount) {
    await db_1.db.query(`
    UPDATE users
    SET lumens = lumens - $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId, amount]);
}
