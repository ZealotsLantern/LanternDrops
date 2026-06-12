import { EmbedBuilder } from "discord.js";

export function renderLevelUp(username: string, level: number, title: string) {
  return new EmbedBuilder()
    .setTitle("🌟 Level Up!")
    .setDescription(
      `**${username}** has reached **Level ${level}**!\n\n` +
      `🏮 New Title: **${title}**`
    )
    .setColor(0xf5b942);
}
