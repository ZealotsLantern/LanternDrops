"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculateLumensFromXP = calculateLumensFromXP;
exports.awardLumensForXP = awardLumensForXP;
const userRepository_1 = require("../../database/repositories/userRepository");
function calculateLumensFromXP(xpAmount) {
    return Math.floor(xpAmount / 2);
}
async function awardLumensForXP(guildId, discordId, xpAmount) {
    const lumensAmount = calculateLumensFromXP(xpAmount);
    if (lumensAmount <= 0) {
        return 0;
    }
    await (0, userRepository_1.addLumens)(guildId, discordId, lumensAmount);
    return lumensAmount;
}
