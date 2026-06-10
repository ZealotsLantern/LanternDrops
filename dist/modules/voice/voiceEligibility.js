"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isHumanVoiceMember = isHumanVoiceMember;
exports.isActiveVoiceState = isActiveVoiceState;
exports.countEligibleHumans = countEligibleHumans;
exports.isEligibleForVoiceXP = isEligibleForVoiceXP;
function isHumanVoiceMember(member) {
    return !member.user.bot;
}
function isActiveVoiceState(state) {
    return (!state.selfDeaf &&
        !state.serverDeaf &&
        !state.selfMute &&
        !state.serverMute);
}
function countEligibleHumans(channel) {
    return channel.members.filter((member) => {
        if (!isHumanVoiceMember(member))
            return false;
        const voiceState = member.voice;
        if (!isActiveVoiceState(voiceState))
            return false;
        return true;
    }).size;
}
function isEligibleForVoiceXP(member) {
    const channel = member.voice.channel;
    if (!channel)
        return false;
    if (!isHumanVoiceMember(member))
        return false;
    if (!isActiveVoiceState(member.voice))
        return false;
    return countEligibleHumans(channel) >= 2;
}
