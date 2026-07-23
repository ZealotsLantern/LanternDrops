import {
  ChatInputCommandInteraction,
  SlashCommandOptionsOnlyBuilder,
  SlashCommandBuilder,
  SlashCommandSubcommandsOnlyBuilder,
} from "discord.js";

import * as balanceCommand from "./economy/balance";
import * as profileCommand from "./economy/profile";
import * as shopCommand from "./economy/shop";
import * as redeemCommand from "./economy/redeem";
import * as inventoryCommand from "./economy/inventory";

import * as questCommand from "./quests/quest";
import * as questsCommand from "./quests/quests";
import * as loreCommand from "./lore/lore";

import * as testAchievementCommand from "./admin/testAchievement";
import * as testProgressCommand from "./admin/testProgress";
import * as testLevelCommand from "./admin/testLevel";
import * as resetAchievementCommand from "./admin/resetAchievement";
import * as testQuestCommand from "./admin/testQuest";
import * as testLevelUpCommand from "./admin/testLevelUp";
import * as staffPermissionCommand from "./admin/staffPermission";
import * as loreRoleCommand from "./admin/loreRole";
import * as loreConfigCommand from "./admin/loreConfig";

export type BotCommand = {
  data:
    | SlashCommandBuilder
    | SlashCommandOptionsOnlyBuilder
    | SlashCommandSubcommandsOnlyBuilder;
  execute: (interaction: ChatInputCommandInteraction) => Promise<void>;
};

export const commands = new Map<string, BotCommand>([
  [balanceCommand.data.name, balanceCommand],
  [profileCommand.data.name, profileCommand],
  [shopCommand.data.name, shopCommand],
  [redeemCommand.data.name, redeemCommand],
  [inventoryCommand.data.name, inventoryCommand],
  [questCommand.data.name, questCommand],
  [questsCommand.data.name, questsCommand],
  [loreCommand.data.name, loreCommand],
  [testAchievementCommand.data.name, testAchievementCommand],
  [testProgressCommand.data.name, testProgressCommand],
  [testLevelCommand.data.name, testLevelCommand],
  [resetAchievementCommand.data.name, resetAchievementCommand],
[testQuestCommand.data.name, testQuestCommand],
[testLevelUpCommand.data.name, testLevelUpCommand],
[staffPermissionCommand.data.name, staffPermissionCommand],
[loreRoleCommand.data.name, loreRoleCommand],
[loreConfigCommand.data.name, loreConfigCommand],
]);

export const commandData = Array.from(commands.values()).map((command) =>
  command.data.toJSON()
);
