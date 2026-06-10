"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRedemption = createRedemption;
exports.getUserRedemptions = getUserRedemptions;
const db_1 = require("../db");
async function createRedemption(guildId, discordId, rewardCode, costLumens) {
    await db_1.db.query(`
    INSERT INTO user_redemptions (
      guild_id,
      discord_id,
      reward_code,
      cost_lumens
    )
    VALUES ($1, $2, $3, $4)
    `, [guildId, discordId, rewardCode, costLumens]);
}
async function getUserRedemptions(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT
      reward_code,
      cost_lumens,
      status,
      created_at,
      updated_at
    FROM user_redemptions
    WHERE guild_id = $1
      AND discord_id = $2
    ORDER BY created_at DESC
    LIMIT 10
    `, [guildId, discordId]);
    return result.rows;
}
