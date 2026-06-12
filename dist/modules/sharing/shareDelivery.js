"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSharePromptDM = sendSharePromptDM;
const sharePrompt_1 = require("./sharePrompt");
async function sendSharePromptDM(user, contentType, embed, targetChannelId) {
    try {
        await user.send((0, sharePrompt_1.createSharePrompt)(contentType, user.id, embed, targetChannelId));
        return true;
    }
    catch (error) {
        console.error("Failed to send share prompt DM:", error);
        return false;
    }
}
