/**
 * Return a new array with the item at `from` moved to `to`.
 * Out-of-range indices and no-op moves return a shallow copy.
 */
export function arrayMove<T>(items: readonly T[], from: number, to: number): T[] {
  if (from === to) return items.slice();
  if (from < 0 || to < 0 || from >= items.length || to >= items.length) return items.slice();
  const next = items.slice();
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}
