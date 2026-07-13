/**
 * Calculates the target scale for a card based on its index and the total number of cards.
 * Cards earlier in the stack scale down more, creating the visual depth effect
 * where background cards appear progressively smaller.
 */
export const getTargetScale = (index: number, total: number): number => {
  return Math.max(0.5, 1 - (total - index - 1) * 0.05);
};

/**
 * Generates the scroll progress range [start, end] for a card's scale animation.
 * Each card begins its scale transition at a different point in the overall
 * scroll progress, creating staggered timing.
 */
export const getScrollRange = (
  index: number,
  total: number
): [number, number] => {
  const interval = 1 / total;
  return [index * interval, 1];
};

/**
 * Derives the currently active card index from the overall scroll progress.
 * Each card owns an equal slice of the scroll range.
 */
export const getActiveCardIndex = (progress: number, total: number): number => {
  if (total <= 0) return 0;
  const interval = 1 / total;
  const index = Math.floor(progress / interval);
  return Math.min(index, total - 1);
};
