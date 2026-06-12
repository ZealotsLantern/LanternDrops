import { Message } from "discord.js";
import { createUser, addXP } from "../../database/repositories/userRepository";
import { checkLevelUp } from "../levels/levelService";
import { getTitleForLevel } from "../../database/repositories/levelRepository";
import { awardLumensForXP } from "../economy/lumensService";
import { incrementQuestsByCategory } from "../quests/questService";
import { awardQuestRewards } from "../quests/questRewards";
import { checkLevelMilestones } from "../achievements/achievementTracker";
import { CHANNELS } from "../../config/channels";
import { sendSharePromptDM } from "../sharing/shareDelivery";
import { renderLevelUp } from "../profile/levelUpRenderer";

const cooldowns = new Map<string, number>();

const COOLDOWN_MS = 60_000;
const MIN_XP = 10;
const MAX_XP = 20;

function getRandomXP(): number {
  return Math.floor(Math.random() * (MAX_XP - MIN_XP + 1)) + MIN_XP;
}

function getCooldownKey(guildId: string, userId: string): string {
  return `${guildId}:${userId}`;
}

export async function handleMessageXP(message: Message): Promise<void> {
  if (message.author.bot) return;
  if (!message.guild) return;

  const guildId = message.guild.id;
  const userId = message.author.id;
  const username = message.author.username;
  const cooldownKey = getCooldownKey(guildId, userId);
  const now = Date.now();
  const lastXP = cooldowns.get(cooldownKey) ?? 0;

  if (now - lastXP < COOLDOWN_MS) {
    return;
  }

  await createUser(guildId, userId, username);

  const xpAmount = getRandomXP();

  await addXP(guildId, userId, xpAmount);
  const lumensAmount = await awardLumensForXP(guildId, userId, xpAmount);

const questResults = await incrementQuestsByCategory(
  guildId,
  userId,
  "COMMUNITY",
  1
);

for (const questResult of questResults) {
  if (questResult.completedNow && message.channel.isSendable()) {
    await awardQuestRewards(
      guildId,
      userId,
      questResult.quest
    );

    await message.channel.send(
      `📜 **Quest Complete!**\n\n` +
      `**${questResult.quest.name}**\n` +
      `${questResult.quest.description}\n\n` +
      `Reward:\n` +
      `+${questResult.quest.rewardXP} XP\n` +
      `+${questResult.quest.rewardLumens} Lumens`
    );
  }
}

  const newLevel = await checkLevelUp(guildId, userId);

  if (newLevel) {
    const title = await getTitleForLevel(guildId, newLevel);
    await checkLevelMilestones(guildId, userId, newLevel);

const levelUpEmbed = renderLevelUp(
  message.author.username,
  newLevel,
  title?.title ?? "Wanderer"
);

const dmSent = await sendSharePromptDM(
  message.author,
  "level",
  levelUpEmbed,
  CHANNELS.progression
);

if (!dmSent && message.channel.isSendable()) {
  await message.channel.send(
    `${message.author}, you leveled up to **Level ${newLevel}**! ` +
    `I could not DM you a share prompt.`
  );
}
  }

  cooldowns.set(cooldownKey, now);

  console.log(
    `Awarded ${xpAmount} XP and ${lumensAmount} Lumens to ${username} in ${message.guild.name}`
  );
}

