"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfileData = getProfileData;
const db_1 = require("../../database/db");
const userRepository_1 = require("../../database/repositories/userRepository");
const levelRepository_1 = require("../../database/repositories/levelRepository");
async function getProfileData(guildId, discordId) {
    const user = await (0, userRepository_1.getUser)(guildId, discordId);
    if (!user) {
        return null;
    }
    const title = await (0, levelRepository_1.getTitleForLevel)(guildId, user.level);
    const achievementsResult = await db_1.db.query(`
    SELECT
      a.achievement_code,
      a.name,
      a.description,
      a.category,
      a.rarity,
      ua.awarded_at
    FROM user_achievements ua
    JOIN achievements a
      ON a.guild_id = ua.guild_id
     AND a.achievement_code = ua.achievement_code
    WHERE ua.guild_id = $1
      AND ua.discord_id = $2
      AND a.hidden = FALSE
    ORDER BY ua.awarded_at DESC
    LIMIT 5
    `, [guildId, discordId]);
    const achievementCountResult = await db_1.db.query(`
    SELECT COUNT(*)::int AS count
    FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return {
        user,
        title: title?.title ?? "Wanderer",
        recentAchievements: achievementsResult.rows,
        achievementCount: achievementCountResult.rows[0]?.count ?? 0,
    };
}
