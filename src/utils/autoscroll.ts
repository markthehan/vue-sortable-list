export interface EdgeScrollOptions {
  /** Distance in pixels from an edge where scrolling starts. */
  threshold?: number;
  /** Maximum scroll delta in pixels per animation frame. */
  maxStep?: number;
}

/**
 * Compute a vertical scroll delta for a pointer near the top or bottom edge of
 * a viewport or scroll container. Returns 0 when the pointer is in the middle.
 */
export function edgeScrollDelta(
  clientY: number,
  rect: Pick<DOMRect, 'top' | 'bottom'>,
  options: EdgeScrollOptions = {},
): number {
  const threshold = options.threshold ?? 48;
  const maxStep = options.maxStep ?? 24;
  if (threshold <= 0 || maxStep <= 0) return 0;

  const topDistance = clientY - rect.top;
  const bottomDistance = rect.bottom - clientY;

  if (topDistance < 0) return -maxStep;
  if (bottomDistance < 0) return maxStep;
  if (topDistance < threshold) {
    return -Math.max(1, Math.ceil(maxStep * (1 - topDistance / threshold)));
  }
  if (bottomDistance < threshold) {
    return Math.max(1, Math.ceil(maxStep * (1 - bottomDistance / threshold)));
  }
  return 0;
}
