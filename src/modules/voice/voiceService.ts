import { VoiceBasedChannel, VoiceState } from "discord.js";
import { addXP, addLumens } from "../../database/repositories/userRepository";
import { countEligibleHumans,isEligibleForVoiceXP,} from "./voiceEligibility";
import { checkVoiceAchievements } from "../achievements/voiceAchievements";
import { incrementQuestsByCategory } from "../quests/questService";
import { awardQuestRewards } from "../quests/questRewards";
import { checkVoiceInitiate } from "../achievements/achievementTracker";
import { checkVoiceHourMilestones } from "../achievements/achievementTracker";

type VoiceSession = {
  guildId: string;
  userId: string;
  channelId: string;
  startedAt: number;
  eligible: boolean;
  eligibleSince: number | null;
  totalEligibleMs: number;
  rewardedEligibleMs: number;
};

const activeVoiceSessions = new Map<string, VoiceSession>();
const VOICE_REWARD_INTERVAL_MS = 60_000;
const VOICE_XP_PER_MINUTE = 2;
const VOICE_LUMENS_PER_MINUTE = 1;

let rewardLoopStarted = false;

function sessionKey(guildId: string, userId: string): string {
  return `${guildId}:${userId}`;
}

function startSession(
  guildId: string,
  userId: string,
  channelId: string,
  eligible: boolean
): void {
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

  console.log(
    `VOICE SESSION STARTED: user=${userId}, channel=${channelId}, eligible=${eligible}`
  );
}

function pauseSession(session: VoiceSession): void {
  if (!session.eligible) return;

  const now = Date.now();

  if (session.eligibleSince) {
    session.totalEligibleMs += now - session.eligibleSince;
  }

  session.eligible = false;
  session.eligibleSince = null;

  console.log(
    `VOICE SESSION PAUSED: user=${session.userId}, totalEligibleSeconds=${Math.floor(
      session.totalEligibleMs / 1000
    )}`
  );
}

function resumeSession(session: VoiceSession): void {
  if (session.eligible) return;

  session.eligible = true;
  session.eligibleSince = Date.now();

  console.log(`VOICE SESSION RESUMED: user=${session.userId}`);
}

function endSession(guildId: string, userId: string): void {
  const key = sessionKey(guildId, userId);
  const session = activeVoiceSessions.get(key);

  if (!session) return;

  if (session.eligible && session.eligibleSince) {
    session.totalEligibleMs += Date.now() - session.eligibleSince;
  }

  console.log(
    `VOICE SESSION ENDED: user=${userId}, totalEligibleSeconds=${Math.floor(
      session.totalEligibleMs / 1000
    )}`
  );

  activeVoiceSessions.delete(key);
}

function recalculateChannelSessions(channel: VoiceBasedChannel): void {
  for (const [, member] of channel.members) {
    if (member.user.bot) continue;

    const guildId = member.guild.id;
    const userId = member.user.id;
    const key = sessionKey(guildId, userId);
    const session = activeVoiceSessions.get(key);
    const eligibleNow = isEligibleForVoiceXP(member);

    if (!session) {
      startSession(guildId, userId, channel.id, eligibleNow);
      continue;
    }

    session.channelId = channel.id;

    if (eligibleNow) {
      resumeSession(session);
    } else {
      pauseSession(session);
    }
  }
}

function getCurrentEligibleMs(session: VoiceSession): number {
  if (!session.eligible || !session.eligibleSince) {
    return session.totalEligibleMs;
  }

  return session.totalEligibleMs + (Date.now() - session.eligibleSince);
}

function startVoiceRewardLoop(): void {
  if (rewardLoopStarted) return;

  rewardLoopStarted = true;

  setInterval(async () => {
    for (const session of activeVoiceSessions.values()) {
const currentEligibleMs = getCurrentEligibleMs(session);
const unrewardedMs = currentEligibleMs - session.rewardedEligibleMs;

if (unrewardedMs < VOICE_REWARD_INTERVAL_MS) continue;

const rewardChunks = Math.floor(
  unrewardedMs / VOICE_REWARD_INTERVAL_MS
);

const xpReward = rewardChunks * VOICE_XP_PER_MINUTE;
const lumenReward = rewardChunks * VOICE_LUMENS_PER_MINUTE;

      try {
        await addXP(
          session.guildId,
          session.userId,
          xpReward
        );

        await addLumens(
          session.guildId,
          session.userId,
          lumenReward
        );
session.rewardedEligibleMs += rewardChunks * VOICE_REWARD_INTERVAL_MS;

const totalRewardedVoiceMinutes = Math.floor(
  session.rewardedEligibleMs / VOICE_REWARD_INTERVAL_MS
);

        await checkVoiceAchievements(
          session.guildId,
          session.userId,
          totalRewardedVoiceMinutes
);

const voiceQuestResults = await incrementQuestsByCategory(
  session.guildId,
  session.userId,
  "VOICE",
  rewardChunks
);

for (const voiceQuestResult of voiceQuestResults) {
  if (voiceQuestResult.completedNow) {
    await awardQuestRewards(
      session.guildId,
      session.userId,
      voiceQuestResult.quest
    );

    console.log(
      `VOICE QUEST COMPLETE: user=${session.userId}, quest=${voiceQuestResult.quest.code}`
    );
  }
}

await checkVoiceHourMilestones(
  session.guildId,
  session.userId,
  rewardChunks
);
console.log(
  `VOICE REWARD: user=${session.userId}, minutes=${rewardChunks}, xp=${xpReward}, lumens=${lumenReward}`
);
      } catch (error) {
        console.error("Voice reward failed:", error);
      }
    }
  }, VOICE_REWARD_INTERVAL_MS);

  console.log("VOICE REWARD LOOP STARTED");
}


export async function handleVoiceStateUpdate(
  oldState: VoiceState,
  newState: VoiceState
): Promise<void> {

  startVoiceRewardLoop();

  if (!oldState.channelId && newState.channelId && newState.member?.user) {
    await checkVoiceInitiate(
      newState.guild.id,
      newState.member.user.id
    );
  }

  const oldChannel = oldState.channel;
  const newChannel = newState.channel;

const affectedChannels = new Set<VoiceBasedChannel>();

if (oldChannel) affectedChannels.add(oldChannel);
if (newChannel) affectedChannels.add(newChannel);

for (const channel of affectedChannels) {
  const eligibleCount = countEligibleHumans(channel);

  console.log(
    `VOICE ELIGIBILITY: channel=${channel.id}, eligibleHumans=${eligibleCount}`
  );

  for (const [, member] of channel.members) {
    const eligible = isEligibleForVoiceXP(member);

    console.log(
      `VOICE MEMBER: ${member.user.username} eligible=${eligible}`
    );
  }

  recalculateChannelSessions(channel);
}

const userId = newState.member?.id ?? oldState.member?.id;
const guildId = newState.guild.id;

if (!userId) return;

if (oldChannel && !newChannel) {
  endSession(guildId, userId);
} 
}
