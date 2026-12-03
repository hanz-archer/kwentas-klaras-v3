/** First `limit` items, or all of them when expanded; reports how many are hidden. */
export const selectVisibleItems = <T>(
  items: T[],
  expanded: boolean,
  limit: number
): { visible: T[]; hiddenCount: number } => {
  if (expanded || items.length <= limit) {
    return { visible: items, hiddenCount: 0 }
  }
  return { visible: items.slice(0, limit), hiddenCount: items.length - limit }
}
