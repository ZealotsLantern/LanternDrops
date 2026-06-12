import { TextChannel, User } from "discord.js";
import { CHANNELS } from "../../config/channels";
import { sendSharePromptDM } from "../sharing/shareDelivery";
import { renderAchievementUnlock } from "./achievementRenderer";

export async function notifyAchievement(
  channel: TextChannel,
  achievement: any,
  user?: User
) {
  if (user) {
    const embed = renderAchievementUnlock(
      user.username,
      achievement
    );

    const dmSent = await sendSharePromptDM(
      user,
      "achievement",
      embed,
      CHANNELS.progression
    );

    if (!dmSent) {
      await channel.send(
        `${user}, you unlocked **${achievement.name}**! I could not DM you a share prompt.`
      );
    }

    return;
  }

  await channel.send(
    `🏆 **Achievement Unlocked!**\n\n` +
      `**${achievement.name}**\n` +
      `${achievement.description}\n\n` +
      `+${achievement.xp_reward} XP\n` +
      `+${achievement.lumens_reward} Lumens`
  );
}
