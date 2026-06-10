import { ChatInputCommandInteraction } from "discord.js";

import * as balanceCommand from "../commands/economy/balance";
import * as profileCommand from "../commands/economy/profile";
import * as shopCommand from "../commands/economy/shop";
import * as redeemCommand from "../commands/economy/redeem";
import * as inventoryCommand from "../commands/economy/inventory";

import * as questCommand from "../commands/quests/quest";
import * as questsCommand from "../commands/quests/quests";

import * as testAchievementCommand from "../commands/admin/testAchievement";

export async function handleInteraction(
  interaction: ChatInputCommandInteraction
) {
  switch (interaction.commandName) {
    case "balance":
      await balanceCommand.execute(interaction);
      break;

    case "profile":
      await profileCommand.execute(interaction);
      break;

    case "shop":
      await shopCommand.execute(interaction);
      break;

    case "redeem":
      await redeemCommand.execute(interaction);
      break;

    case "inventory":
      await inventoryCommand.execute(interaction);
      break;

    case "quest":
      await questCommand.execute(interaction);
      break;

    case "quests":
      await questsCommand.execute(interaction);
      break;

    case "test-achievement":
      await testAchievementCommand.execute(interaction);
      break;
  }
}
