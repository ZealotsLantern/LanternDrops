import { EmbedBuilder, User } from "discord.js";
import { createSharePrompt, ShareContentType } from "./sharePrompt";

export async function sendSharePromptDM(
  user: User,
  contentType: ShareContentType,
  embed: EmbedBuilder,
  targetChannelId?: string | null
) {
  try {
    await user.send(
      createSharePrompt(
        contentType,
        user.id,
        embed,
        targetChannelId
      )
    );

    return true;
  } catch (error) {
    console.error("Failed to send share prompt DM:", error);
    return false;
  }
}
