export function createProgressBar(
  current: number,
  target: number,
  size: number = 10
): string {
  if (target <= 0) {
    return "░".repeat(size);
  }

  const ratio = Math.min(current / target, 1);
  const filled = Math.round(ratio * size);
  const empty = size - filled;

  return "█".repeat(filled) + "░".repeat(empty);
}
