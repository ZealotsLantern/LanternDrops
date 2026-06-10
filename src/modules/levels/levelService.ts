import {
  getUserXP,
  getUserLevel,
  updateLevel
} from "../../database/repositories/userRepository";

export function getXPRequired(level: number): number {
  return 5 * level * level + 50 * level + 100;
}

export function calculateLevel(xp: number): number {
  let level = 1;

  while (xp >= getXPRequired(level)) {
    level++;
  }

  return level;
}

export async function checkLevelUp(
  guildId: string,
  discordId: string
): Promise<number | null> {
  const xp = await getUserXP(guildId, discordId);

  const currentLevel = await getUserLevel(
    guildId,
    discordId
  );

  const newLevel = calculateLevel(xp);

  if (newLevel > currentLevel) {
    await updateLevel(
      guildId,
      discordId,
      newLevel
    );

    return newLevel;
  }

  return null;
}
