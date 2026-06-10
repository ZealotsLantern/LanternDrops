import { db } from "../../database/db";
import { QUESTS } from "./questDefinitions";
import { QuestCategory } from "./questTypes";
import { checkFirstQuest,checkQuestMilestones, } from "../achievements/achievementTracker";


export async function incrementQuestProgress(
  guildId: string,
  discordId: string,
  questCode: string,
  amount: number = 1
) {
  const quest = QUESTS.find((q) => q.code === questCode);

  if (!quest) {
    return null;
  }

  const result = await db.query(
    `
    INSERT INTO user_quest_progress (
      guild_id,
      discord_id,
      quest_code,
      current_progress,
      completed
    )
    VALUES ($1, $2, $3, $4, FALSE)
    ON CONFLICT (guild_id, discord_id, quest_code)
    DO UPDATE SET
      current_progress = user_quest_progress.current_progress + $4,
      updated_at = NOW()
    RETURNING *
    `,
    [guildId, discordId, questCode, amount]
  );

  const progress = result.rows[0];

  if (progress.completed) {
  return {
    quest,
    progress,
    completedNow: false,
  };
}

  if (!progress.completed && progress.current_progress >= quest.targetAmount) {
const completedResult = await db.query(
  `
  UPDATE user_quest_progress
  SET completed = TRUE,
      completed_at = NOW(),
      updated_at = NOW()
  WHERE guild_id = $1
    AND discord_id = $2
    AND quest_code = $3
  RETURNING *
  `,
  [guildId, discordId, questCode]
);

await checkFirstQuest(guildId, discordId);
const questCountResult = await db.query(
  `
  SELECT COUNT(*)::int AS completed_count
  FROM user_quest_progress
  WHERE guild_id = $1
    AND discord_id = $2
    AND completed = TRUE
  `,
  [guildId, discordId]
);

await checkQuestMilestones(
  guildId,
  discordId,
  questCountResult.rows[0].completed_count
);
    return {
      quest,
      progress: completedResult.rows[0],
      completedNow: true,
    };
  }

  return {
    quest,
    progress,
    completedNow: false,
  };
}

export async function incrementQuestsByCategory(
  guildId: string,
  discordId: string,
  category: QuestCategory,
  amount: number = 1
) {
  const quests = QUESTS.filter((quest) => quest.category === category);
  const results = [];

  for (const quest of quests) {
    const result = await incrementQuestProgress(
      guildId,
      discordId,
      quest.code,
      amount
    );

    if (result) {
      results.push(result);
    }
  }

  return results;
}
