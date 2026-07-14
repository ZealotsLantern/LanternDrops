import { MEMORY_DEFINITIONS } from "./identityConfig";
import { IdentitySourceType } from "./identityTypes";
import {
  getUserMemories,
  grantMemory,
  hasMemory,
} from "./memoryRepository";
import { ensureIdentityExists } from "./identityService";

const MEMORIES_ENABLED = false;

export async function awardMemory(
  guildId: string,
  discordId: string,
  memoryCode: string,
  sourceType: IdentitySourceType,
  sourceId?: string
): Promise<boolean> {
  if (!MEMORIES_ENABLED) {
    return false;
  }

  const memoryExists = MEMORY_DEFINITIONS.some(
    (memory) => memory.code === memoryCode
  );

  if (!memoryExists) {
    throw new Error(`Unknown memory code: ${memoryCode}`);
  }

  await ensureIdentityExists(guildId, discordId);

  return grantMemory(
    guildId,
    discordId,
    memoryCode,
    sourceType,
    sourceId
  );
}

export async function userHasMemory(
  guildId: string,
  discordId: string,
  memoryCode: string
): Promise<boolean> {
  await ensureIdentityExists(guildId, discordId);

  return hasMemory(guildId, discordId, memoryCode);
}

export async function getMemoriesForUser(
  guildId: string,
  discordId: string
): Promise<string[]> {
  await ensureIdentityExists(guildId, discordId);

  return getUserMemories(guildId, discordId);
}

