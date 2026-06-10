"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUser = getUser;
exports.createUser = createUser;
exports.addXP = addXP;
exports.getUserLevel = getUserLevel;
exports.updateLevel = updateLevel;
exports.getUserXP = getUserXP;
exports.getUserLumens = getUserLumens;
exports.addLumens = addLumens;
exports.removeLumens = removeLumens;
const db_1 = require("../db");
async function getUser(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT *
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return result.rows[0] ?? null;
}
async function createUser(guildId, discordId, username) {
    await db_1.db.query(`
    INSERT INTO users (
      guild_id,
      discord_id,
      username
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (guild_id, discord_id)
    DO NOTHING
    `, [guildId, discordId, username]);
}
async function addXP(guildId, discordId, amount) {
    await db_1.db.query(`
    UPDATE users
    SET xp = xp + $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId, amount]);
}
async function getUserLevel(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT level
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return result.rows[0]?.level ?? 1;
}
async function updateLevel(guildId, discordId, level) {
    await db_1.db.query(`
    UPDATE users
    SET level = $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId, level]);
}
async function getUserXP(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT xp
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return result.rows[0]?.xp ?? 0;
}
async function getUserLumens(guildId, discordId) {
    const result = await db_1.db.query(`
    SELECT lumens
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId]);
    return result.rows[0]?.lumens ?? 0;
}
async function addLumens(guildId, discordId, amount) {
    await db_1.db.query(`
    UPDATE users
    SET lumens = lumens + $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `, [guildId, discordId, amount]);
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
