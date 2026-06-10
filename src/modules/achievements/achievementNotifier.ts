import { TextChannel } from "discord.js";

export async function notifyAchievement(channel: TextChannel, achievement: any) {
  await channel.send(
    `🏆 **Achievement Unlocked!**\n\n` +
      `**${achievement.name}**\n` +
      `${achievement.description}\n\n` +
      `+${achievement.xp_reward} XP\n` +
      `+${achievement.lumen_reward} Lumens`
  );
}
