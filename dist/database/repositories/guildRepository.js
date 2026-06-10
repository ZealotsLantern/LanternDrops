"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getGuildSettings = getGuildSettings;
const db_1 = require("../db");
async function getGuildSettings(guildId) {
    const result = await db_1.db.query(`
    SELECT
      guild_id,
      guild_name,
      currency_name,
      quest_name,
      reputation_name,
      new_member_title,
      welcome_enabled,
      voice_xp_enabled,
      patreon_enabled
    FROM guild_settings
    WHERE guild_id = $1
    `, [guildId]);
    return result.rows[0] ?? null;
}
