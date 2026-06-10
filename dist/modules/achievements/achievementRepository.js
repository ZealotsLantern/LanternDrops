"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasAchievement = hasAchievement;
const db_1 = require("../../database/db");
async function hasAchievement(guildId, discordId, achievementCode) {
    const result = await db_1.db.query(`
    SELECT 1
    FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `, [guildId, discordId, achievementCode]);
    return result.rowCount !== 0;
}
