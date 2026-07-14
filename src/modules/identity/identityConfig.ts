import {
  CompanionTagDefinition,
  GameDefinition,
  MemoryDefinition,
  TitleDefinition,
} from "./identityTypes";

export const TITLE_DEFINITIONS: TitleDefinition[] = [
  {
    code: "FIRST_LIGHT",
    name: "First Light",
    description: "A traveler beginning their journey.",
    sourceType: "LEVEL",
  },
  {
    code: "CAMPFIRE_REGULAR",
    name: "Campfire Regular",
    description: "A familiar face near the fire.",
    sourceType: "LEVEL",
  },
  {
    code: "HELPFUL_PRESENCE",
    name: "Helpful Presence",
    description: "Known for making the community warmer.",
    sourceType: "REPUTATION",
  },
];

export const COMPANION_TAGS: CompanionTagDefinition[] = [
  {
    code: "CASUAL",
    label: "Casual",
    description: "Enjoys relaxed play.",
  },
  {
    code: "VOICE_PREFERRED",
    label: "Voice Preferred",
    description: "Usually prefers voice chat.",
  },
  {
    code: "NEW_PLAYER_FRIENDLY",
    label: "New Player Friendly",
    description: "Happy to help newer travelers.",
  },
  {
    code: "NIGHT_OWL",
    label: "Night Owl",
    description: "Often around late at night.",
  },
];

export const GAME_DEFINITIONS: GameDefinition[] = [
  {
    code: "HELLDIVERS",
    name: "Helldivers",
  },
  {
    code: "MINECRAFT",
    name: "Minecraft",
  },
  {
    code: "PHASMOPHOBIA",
    name: "Phasmophobia",
  },
  {
    code: "JACKBOX",
    name: "Jackbox",
  },
];

export const MEMORY_DEFINITIONS: MemoryDefinition[] = [
  {
    code: "FOUNDING_FLAME",
    name: "Founding Flame",
    description: "Present near the beginning of the Lantern.",
    sourceType: "EVENT",
  },
  {
    code: "FIRST_QUEST",
    name: "First Quest",
    description: "Completed their first quest.",
    sourceType: "QUEST",
  },
];
