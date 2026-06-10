"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleVoiceStateUpdate = handleVoiceStateUpdate;
const userRepository_1 = require("../../database/repositories/userRepository");
const voiceEligibility_1 = require("./voiceEligibility");
const voiceAchievements_1 = require("../achievements/voiceAchievements");
const questService_1 = require("../quests/questService");
const questRewards_1 = require("../quests/questRewards");
const achievementTracker_1 = require("../achievements/achievementTracker");
const achievementTracker_2 = require("../achievements/achievementTracker");
const activeVoiceSessions = new Map();
const VOICE_REWARD_INTERVAL_MS = 60_000;
const VOICE_XP_PER_MINUTE = 2;
const VOICE_LUMENS_PER_MINUTE = 1;
let rewardLoopStarted = false;
function sessionKey(guildId, userId) {
    return `${guildId}:${userId}`;
}
function startSession(guildId, userId, channelId, eligible) {
    const now = Date.now();
    activeVoiceSessions.set(sessionKey(guildId, userId), {
        guildId,
        userId,
        channelId,
        startedAt: now,
        eligible,
        eligibleSince: eligible ? now : null,
        totalEligibleMs: 0,
        rewardedEligibleMs: 0,
    });
    console.log(`VOICE SESSION STARTED: user=${userId}, channel=${channelId}, eligible=${eligible}`);
}
function pauseSession(session) {
    if (!session.eligible)
        return;
    const now = Date.now();
    if (session.eligibleSince) {
        session.totalEligibleMs += now - session.eligibleSince;
    }
    session.eligible = false;
    session.eligibleSince = null;
    console.log(`VOICE SESSION PAUSED: user=${session.userId}, totalEligibleSeconds=${Math.floor(session.totalEligibleMs / 1000)}`);
}
function resumeSession(session) {
    if (session.eligible)
        return;
    session.eligible = true;
    session.eligibleSince = Date.now();
    console.log(`VOICE SESSION RESUMED: user=${session.userId}`);
}
function endSession(guildId, userId) {
    const key = sessionKey(guildId, userId);
    const session = activeVoiceSessions.get(key);
    if (!session)
        return;
    if (session.eligible && session.eligibleSince) {
        session.totalEligibleMs += Date.now() - session.eligibleSince;
    }
    console.log(`VOICE SESSION ENDED: user=${userId}, totalEligibleSeconds=${Math.floor(session.totalEligibleMs / 1000)}`);
    activeVoiceSessions.delete(key);
}
function recalculateChannelSessions(channel) {
    for (const [, member] of channel.members) {
        if (member.user.bot)
            continue;
        const guildId = member.guild.id;
        const userId = member.user.id;
        const key = sessionKey(guildId, userId);
        const session = activeVoiceSessions.get(key);
        const eligibleNow = (0, voiceEligibility_1.isEligibleForVoiceXP)(member);
        if (!session) {
            startSession(guildId, userId, channel.id, eligibleNow);
            continue;
        }
        session.channelId = channel.id;
        if (eligibleNow) {
            resumeSession(session);
        }
        else {
            pauseSession(session);
        }
    }
}
function getCurrentEligibleMs(session) {
    if (!session.eligible || !session.eligibleSince) {
        return session.totalEligibleMs;
    }
    return session.totalEligibleMs + (Date.now() - session.eligibleSince);
}
function startVoiceRewardLoop() {
    if (rewardLoopStarted)
        return;
    rewardLoopStarted = true;
    setInterval(async () => {
        for (const session of activeVoiceSessions.values()) {
            const currentEligibleMs = getCurrentEligibleMs(session);
            const unrewardedMs = currentEligibleMs - session.rewardedEligibleMs;
            if (unrewardedMs < VOICE_REWARD_INTERVAL_MS)
                continue;
            const rewardChunks = Math.floor(unrewardedMs / VOICE_REWARD_INTERVAL_MS);
            const xpReward = rewardChunks * VOICE_XP_PER_MINUTE;
            const lumenReward = rewardChunks * VOICE_LUMENS_PER_MINUTE;
            try {
                await (0, userRepository_1.addXP)(session.guildId, session.userId, xpReward);
                await (0, userRepository_1.addLumens)(session.guildId, session.userId, lumenReward);
                session.rewardedEligibleMs += rewardChunks * VOICE_REWARD_INTERVAL_MS;
                const totalRewardedVoiceMinutes = Math.floor(session.rewardedEligibleMs / VOICE_REWARD_INTERVAL_MS);
                await (0, voiceAchievements_1.checkVoiceAchievements)(session.guildId, session.userId, totalRewardedVoiceMinutes);
                const voiceQuestResults = await (0, questService_1.incrementQuestsByCategory)(session.guildId, session.userId, "VOICE", rewardChunks);
                for (const voiceQuestResult of voiceQuestResults) {
                    if (voiceQuestResult.completedNow) {
                        await (0, questRewards_1.awardQuestRewards)(session.guildId, session.userId, voiceQuestResult.quest);
                        console.log(`VOICE QUEST COMPLETE: user=${session.userId}, quest=${voiceQuestResult.quest.code}`);
                    }
                }
                await (0, achievementTracker_2.checkVoiceHourMilestones)(session.guildId, session.userId, rewardChunks);
                console.log(`VOICE REWARD: user=${session.userId}, minutes=${rewardChunks}, xp=${xpReward}, lumens=${lumenReward}`);
            }
            catch (error) {
                console.error("Voice reward failed:", error);
            }
        }
    }, VOICE_REWARD_INTERVAL_MS);
    console.log("VOICE REWARD LOOP STARTED");
}
async function handleVoiceStateUpdate(oldState, newState) {
    startVoiceRewardLoop();
    if (!oldState.channelId && newState.channelId && newState.member?.user) {
        await (0, achievementTracker_1.checkVoiceInitiate)(newState.guild.id, newState.member.user.id);
    }
    const oldChannel = oldState.channel;
    const newChannel = newState.channel;
    const affectedChannels = new Set();
    if (oldChannel)
        affectedChannels.add(oldChannel);
    if (newChannel)
        affectedChannels.add(newChannel);
    for (const channel of affectedChannels) {
        const eligibleCount = (0, voiceEligibility_1.countEligibleHumans)(channel);
        console.log(`VOICE ELIGIBILITY: channel=${channel.id}, eligibleHumans=${eligibleCount}`);
        for (const [, member] of channel.members) {
            const eligible = (0, voiceEligibility_1.isEligibleForVoiceXP)(member);
            console.log(`VOICE MEMBER: ${member.user.username} eligible=${eligible}`);
        }
        recalculateChannelSessions(channel);
    }
    const userId = newState.member?.id ?? oldState.member?.id;
    const guildId = newState.guild.id;
    if (!userId)
        return;
    if (oldChannel && !newChannel) {
        endSession(guildId, userId);
    }
}
