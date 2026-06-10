export type QuestCategory =
  | "COMMUNITY"
  | "VOICE"
  | "STREAM"
  | "CREATIVE"
  | "SUPPORT"
  | "SEASONAL"
  | "SPECIAL";

export type QuestDifficulty =
  | "COMMON"
  | "RARE"
  | "EPIC"
  | "LEGENDARY";

export interface Quest {
  code: string;
  name: string;
  description: string;
  category: QuestCategory;
  difficulty: QuestDifficulty;
  targetAmount: number;
  rewardXP: number;
  rewardLumens: number;
}
