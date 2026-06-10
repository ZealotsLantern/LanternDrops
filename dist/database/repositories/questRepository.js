"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getQuestProgress = getQuestProgress;
const db_1 = require("../db");
async function getQuestProgress(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT *
    FROM user_quest_progress
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return result.rows;
}
