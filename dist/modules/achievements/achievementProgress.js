"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.incrementAchievementProgress = incrementAchievementProgress;
const db_1 = require("../../database/db");
const achievementService_1 = require("./achievementService");
async function incrementAchievementProgress(guildId, discordId, achievementCode, amount, targetAmount) {
    const result = await db_1.db.query(`
    INSERT INTO achievement_progress (
      guild_id,
      discord_id,
      achievement_code,
      current_progress,
      updated_at
    )
    VALUES ($1, $2, $3, $4, NOW())
    ON CONFLICT (guild_id, discord_id, achievement_code)
    DO UPDATE SET
      current_progress = achievement_progress.current_progress + $4,
      updated_at = NOW()
    RETURNING current_progress
    `, [guildId, discordId, achievementCode, amount]);
    const currentProgress = result.rows[0].current_progress;
    if (currentProgress >= targetAmount) {
        return await (0, achievementService_1.awardAchievement)(guildId, discordId, achievementCode);
    }
    return null;
}
