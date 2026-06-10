"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleInteraction = handleInteraction;
const balanceCommand = __importStar(require("../commands/economy/balance"));
const profileCommand = __importStar(require("../commands/economy/profile"));
const shopCommand = __importStar(require("../commands/economy/shop"));
const redeemCommand = __importStar(require("../commands/economy/redeem"));
const inventoryCommand = __importStar(require("../commands/economy/inventory"));
const questCommand = __importStar(require("../commands/quests/quest"));
const questsCommand = __importStar(require("../commands/quests/quests"));
const testAchievementCommand = __importStar(require("../commands/admin/testAchievement"));
async function handleInteraction(interaction) {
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
