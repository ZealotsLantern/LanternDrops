export const LORE_CASE_STATUSES = [
  "UNVERIFIED",
  "VERIFIED",
  "RECORDED",
  "UNDER_INTERPRETATION",
  "EXPLAINED",
  "INTRODUCED",
  "ARCHIVED",
  "UNRESOLVED",
  "CONTINUED",
  "MERGED",
  "DISMISSED",
] as const;

export type LoreCaseStatus = (typeof LORE_CASE_STATUSES)[number];

export const LORE_CASE_ENTRY_TYPES = [
  "DISCOVERY",
  "VERIFICATION",
  "RECORD",
  "INTERPRETATION",
  "EXPLANATION",
  "INTRODUCTION",
  "RESOLUTION",
  "NOTE",
] as const;

export type LoreCaseEntryType = (typeof LORE_CASE_ENTRY_TYPES)[number];

export interface LoreCase {
  id: string;
  guildId: string;
  caseNumber: number;
  title: string;
  status: LoreCaseStatus;
  shortSummary: string | null;
  createdByDiscordId: string;
  closedByDiscordId: string | null;
  continuedCaseId: string | null;
  createdAt: Date;
  updatedAt: Date;
  closedAt: Date | null;
}

export interface LoreCaseEntry {
  id: string;
  loreCaseId: string;
  guildId: string;
  entryType: LoreCaseEntryType;
  content: string;
  sourceUrl: string | null;
  discordChannelId: string | null;
  discordMessageId: string | null;
  createdByDiscordId: string;
  createdAt: Date;
}

export interface CreateLoreCaseInput {
  guildId: string;
  title: string;
  discovery: string;
  shortSummary?: string;
  sourceUrl?: string;
  discordChannelId?: string;
  discordMessageId?: string;
  createdByDiscordId: string;
}

export interface AddLoreCaseEntryInput {
  loreCaseId: string;
  guildId: string;
  entryType: LoreCaseEntryType;
  content: string;
  sourceUrl?: string;
  discordChannelId?: string;
  discordMessageId?: string;
  createdByDiscordId: string;
}

export interface UpdateLoreCaseStatusInput {
  loreCaseId: string;
  guildId: string;
  status: LoreCaseStatus;
  closedByDiscordId?: string;
  continuedCaseId?: string;
}

export function isLoreCaseStatus(value: string): value is LoreCaseStatus {
  return LORE_CASE_STATUSES.includes(value as LoreCaseStatus);
}

export function isLoreCaseEntryType(value: string): value is LoreCaseEntryType {
  return LORE_CASE_ENTRY_TYPES.includes(value as LoreCaseEntryType);
}

