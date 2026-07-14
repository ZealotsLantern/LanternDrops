export type IdentitySourceType =
  | "LEVEL"
  | "ACHIEVEMENT"
  | "QUEST"
  | "REPUTATION"
  | "EVENT"
  | "ADMIN";

export type ProfileVisibility = "PUBLIC" | "PRIVATE";

export interface TitleDefinition {
  code: string;
  name: string;
  description: string;
  sourceType: IdentitySourceType;
}

export interface CompanionTagDefinition {
  code: string;
  label: string;
  description: string;
}

export interface GameDefinition {
  code: string;
  name: string;
}

export interface MemoryDefinition {
  code: string;
  name: string;
  description: string;
  sourceType: IdentitySourceType;
}
