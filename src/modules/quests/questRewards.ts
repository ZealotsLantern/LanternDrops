import { addXP, addLumens } from "../../database/repositories/userRepository";
import { Quest } from "./questTypes";

export async function awardQuestRewards(
  guildId: string,
  discordId: string,
  quest: Quest
): Promise<void> {
  if (quest.rewardXP > 0) {
    await addXP(guildId, discordId, quest.rewardXP);
  }

  if (quest.rewardLumens > 0) {
    await addLumens(guildId, discordId, quest.rewardLumens);
  }
}
