import {
  awardAchievement,
  hasAchievement,
} from "../../database/repositories/achievementRepository";

const VOICE_ACHIEVEMENTS = [
  { code: "VOICE_INITIATE", minutes: 1 },
  { code: "SOCIABLE", minutes: 60 },
  { code: "VOICE_VETERAN", minutes: 600 },
  { code: "CAMPFIRE_KEEPER", minutes: 6000 },
  { code: "ELDER_FLAME", minutes: 30000 },
];

export async function checkVoiceAchievements(
  guildId: string,
  userId: string,
  totalVoiceMinutes: number
): Promise<void> {
  for (const achievement of VOICE_ACHIEVEMENTS) {
    if (totalVoiceMinutes >= achievement.minutes) {
const alreadyEarned = await hasAchievement(
  guildId,
  userId,
  achievement.code
);

if (!alreadyEarned) {
  await awardAchievement(
    guildId,
    userId,
    achievement.code
  );

  console.log(
    `ACHIEVEMENT UNLOCKED: ${achievement.code} for ${userId}`
  );

   }
  }
 }
}
