export const EMBED_COLORS = {
  LANTERN_GOLD: 0xf4b942,
  EMBER_ORANGE: 0xd97706,
  DEEP_CHARCOAL: 0x1e1e24,
  ASH_GRAY: 0xa3a3a3,
  PARCHMENT_CREAM: 0xf5ecd9,
  RELIC_BLUE: 0x4c78a8,

  SUCCESS: 0xf4b942,
  QUEST: 0xd97706,
  ACHIEVEMENT: 0xe6a23c,
  INFO: 0xa3a3a3,
  ERROR: 0xb94a48,
  SHOP: 0xf4b942,
  REPUTATION: 0xd97706,
  DAILY: 0xf4b942,
} as const;

export const WATCHER_FOOTER = {
  text: "The flame remembers.",
} as const;

export const WATCHER_PHRASES = {
  LEVEL_UP: "The Lantern grows brighter.",
  QUEST_COMPLETE: "Another step upon the path.",
  ACHIEVEMENT_UNLOCKED: "Your efforts have been recorded.",
  PURCHASE_COMPLETE: "May it serve you well.",
  DAILY_REWARD: "The flame has not forgotten you.",
  REPUTATION_EARNED: "Another ember joins the fire.",
  INFO: "The flame remembers.",
  ERROR: "The path is obscured.",
} as const;
