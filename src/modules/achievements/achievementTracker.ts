import { awardAchievement } from "./achievementService";
import { incrementAchievementProgress } from "./achievementProgress";

export async function checkFirstMessage(
  guildId: string,
  discordId: string
) {
  return await awardAchievement(
    guildId,
    discordId,
    "FIRST_MESSAGE"
  );
}

export async function checkVoiceInitiate(
  guildId: string,
  discordId: string
) {
  return await awardAchievement(
    guildId,
    discordId,
    "VOICE_INITIATE"
  );
}

export async function checkFirstQuest(
  guildId: string,
  discordId: string
) {
  return await awardAchievement(
    guildId,
    discordId,
    "FIRST_QUEST"
  );
}

export async function checkQuestMilestones(
  guildId: string,
  discordId: string,
  completedQuestCount: number
) {
  if (completedQuestCount >= 10) {
    await awardAchievement(guildId, discordId, "QUEST_10");
  }

  if (completedQuestCount >= 50) {
    await awardAchievement(guildId, discordId, "QUEST_50");
  }

  if (completedQuestCount >= 100) {
    await awardAchievement(guildId, discordId, "QUEST_100");
  }
}
export async function checkLevelMilestones(
  guildId: string,
  discordId: string,
  level: number
) {
  if (level >= 10) {
    await awardAchievement(guildId, discordId, "LEVEL_10");
  }

  if (level >= 25) {
    await awardAchievement(guildId, discordId, "LEVEL_25");
  }
}
export async function checkMessageMilestones(
  guildId: string,
  discordId: string
) {
  const message100 = await incrementAchievementProgress(
    guildId,
    discordId,
    "MESSAGE_100",
    1,
    100
  );

  const message1000 = await incrementAchievementProgress(
    guildId,
    discordId,
    "MESSAGE_1000",
    1,
    1000
  );

  return message100 ?? message1000;
}
export async function checkVoiceHourMilestones(
  guildId: string,
  discordId: string,
  eligibleMinutes: number
) {
  return await incrementAchievementProgress(
    guildId,
    discordId,
    "VOICE_10_HOURS",
    eligibleMinutes,
    600
  );
}
