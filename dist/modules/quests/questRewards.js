"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.awardQuestRewards = awardQuestRewards;
const userRepository_1 = require("../../database/repositories/userRepository");
async function awardQuestRewards(guildId, discordId, quest) {
    if (quest.rewardXP > 0) {
        await (0, userRepository_1.addXP)(guildId, discordId, quest.rewardXP);
    }
    if (quest.rewardLumens > 0) {
        await (0, userRepository_1.addLumens)(guildId, discordId, quest.rewardLumens);
    }
}
