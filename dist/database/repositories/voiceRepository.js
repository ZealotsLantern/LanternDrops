"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startVoiceSession = startVoiceSession;
exports.endVoiceSession = endVoiceSession;
const db_1 = require("../db");
async function startVoiceSession(guildId, discordId) {
    await db_1.db.query(`
    INSERT INTO voice_sessions (
      guild_id,
      discord_id,
      joined_at
    )
    VALUES ($1, $2, NOW())
    `, [guildId, discordId]);
}
async function endVoiceSession(guildId, discordId, durationMinutes, xpAwarded) {
    await db_1.db.query(`
    UPDATE voice_sessions
    SET left_at = NOW(),
        duration_minutes = $3,
        xp_awarded = $4
    WHERE id = (
      SELECT id
      FROM voice_sessions
      WHERE guild_id = $1
        AND discord_id = $2
        AND left_at IS NULL
      ORDER BY joined_at DESC
      LIMIT 1
    )
    `, [guildId, discordId, durationMinutes, xpAwarded]);
}
