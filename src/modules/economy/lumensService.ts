import { addLumens } from "../../database/repositories/userRepository";

export function calculateLumensFromXP(xpAmount: number): number {
  return Math.floor(xpAmount / 2);
}

export async function awardLumensForXP(
  guildId: string,
  discordId: string,
  xpAmount: number
): Promise<number> {
  const lumensAmount = calculateLumensFromXP(xpAmount);

  if (lumensAmount <= 0) {
    return 0;
  }

  await addLumens(guildId, discordId, lumensAmount);

  return lumensAmount;
}
