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
exports.commandData = exports.commands = void 0;
const balanceCommand = __importStar(require("./economy/balance"));
const profileCommand = __importStar(require("./economy/profile"));
const shopCommand = __importStar(require("./economy/shop"));
const redeemCommand = __importStar(require("./economy/redeem"));
const inventoryCommand = __importStar(require("./economy/inventory"));
const questCommand = __importStar(require("./quests/quest"));
const questsCommand = __importStar(require("./quests/quests"));
const loreCommand = __importStar(require("./lore/lore"));
const testAchievementCommand = __importStar(require("./admin/testAchievement"));
const testProgressCommand = __importStar(require("./admin/testProgress"));
const testLevelCommand = __importStar(require("./admin/testLevel"));
const resetAchievementCommand = __importStar(require("./admin/resetAchievement"));
const testQuestCommand = __importStar(require("./admin/testQuest"));
const testLevelUpCommand = __importStar(require("./admin/testLevelUp"));
const staffPermissionCommand = __importStar(require("./admin/staffPermission"));
const loreRoleCommand = __importStar(require("./admin/loreRole"));
const loreConfigCommand = __importStar(require("./admin/loreConfig"));
exports.commands = new Map([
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
exports.commandData = Array.from(exports.commands.values()).map((command) => command.data.toJSON());
