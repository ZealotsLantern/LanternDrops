"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleInteraction = handleInteraction;
const commandRegistry_1 = require("../commands/commandRegistry");
const shareHandler_1 = require("../modules/sharing/shareHandler");
async function handleInteraction(interaction) {
    if (interaction.isButton()) {
        const handled = await (0, shareHandler_1.handleShareButton)(interaction);
        if (handled)
            return;
    }
    if (!interaction.isChatInputCommand())
        return;
    const command = commandRegistry_1.commands.get(interaction.commandName);
    if (!command) {
        await interaction.reply({
            content: `Unknown command: ${interaction.commandName}`,
            ephemeral: true,
        });
        return;
    }
    await command.execute(interaction);
}
