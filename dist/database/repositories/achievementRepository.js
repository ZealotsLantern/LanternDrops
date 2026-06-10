"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasAchievement = hasAchievement;
exports.awardAchievement = awardAchievement;
exports.getAchievement = getAchievement;
const db_1 = require("../db");
async function hasAchievement(guildId, discordId, achievementCode) {
    const result = await db_1.db.query(`
    SELECT 1
    FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `, [guildId, discordId, achievementCode]);
    return (result.rowCount ?? 0) > 0;
}
async function awardAchievement(guildId, discordId, achievementCode) {
    await db_1.db.query(`
    INSERT INTO user_achievements (
      guild_id,
      discord_id,
      achievement_code
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (guild_id, discord_id, achievement_code)
    DO NOTHING
    `, [guildId, discordId, achievementCode]);
}
async function getAchievement(guildId, achievementCode) {
    const result = await db_1.db.query(`
    SELECT *
    FROM achievements
    WHERE guild_id = $1
      AND code = $2
    `, [guildId, achievementCode]);
    return result.rows[0] ?? null;
}
