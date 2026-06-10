"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProgressBar = createProgressBar;
function createProgressBar(current, target, size = 10) {
    if (target <= 0) {
        return "░".repeat(size);
    }
    const ratio = Math.min(current / target, 1);
    const filled = Math.round(ratio * size);
    const empty = size - filled;
    return "█".repeat(filled) + "░".repeat(empty);
}
