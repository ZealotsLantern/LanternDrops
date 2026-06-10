"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.awardAchievement = awardAchievement;
const db_1 = require("../../database/db");
async function awardAchievement(guildId, discordId, achievementCode) {
    const client = await db_1.db.connect();
    try {
        await client.query("BEGIN");
        const achievementResult = await client.query(`
      SELECT *
      FROM achievements
      WHERE guild_id = $1
        AND achievement_code = $2      `, [guildId, achievementCode]);
        if (achievementResult.rowCount === 0) {
            await client.query("ROLLBACK");
            return null;
        }
        const achievement = achievementResult.rows[0];
        const unlockResult = await client.query(`
      INSERT INTO user_achievements (
        guild_id,
        discord_id,
        achievement_code
      )
      VALUES ($1, $2, $3)
      ON CONFLICT (guild_id, discord_id, achievement_code)
      DO NOTHING
      RETURNING *
      `, [guildId, discordId, achievementCode]);
        if (unlockResult.rowCount === 0) {
            await client.query("ROLLBACK");
            return null;
        }
        await client.query(`
      UPDATE users
      SET
        xp = xp + $3,
        lumens = lumens + $4
      WHERE guild_id = $1
        AND discord_id = $2
      `, [
            guildId,
            discordId,
            achievement.xp_reward,
            achievement.lumens_reward,
        ]);
        await client.query("COMMIT");
        return achievement;
    }
    catch (error) {
        await client.query("ROLLBACK");
        console.error("Achievement award error:", error);
        return null;
    }
    finally {
        client.release();
    }
}
