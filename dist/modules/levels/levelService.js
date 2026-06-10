"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getXPRequired = getXPRequired;
exports.calculateLevel = calculateLevel;
exports.checkLevelUp = checkLevelUp;
const userRepository_1 = require("../../database/repositories/userRepository");
function getXPRequired(level) {
    return 5 * level * level + 50 * level + 100;
}
function calculateLevel(xp) {
    let level = 1;
    while (xp >= getXPRequired(level)) {
        level++;
    }
    return level;
}
async function checkLevelUp(guildId, discordId) {
    const xp = await (0, userRepository_1.getUserXP)(guildId, discordId);
    const currentLevel = await (0, userRepository_1.getUserLevel)(guildId, discordId);
    const newLevel = calculateLevel(xp);
    if (newLevel > currentLevel) {
        await (0, userRepository_1.updateLevel)(guildId, discordId, newLevel);
        return newLevel;
    }
    return null;
}
