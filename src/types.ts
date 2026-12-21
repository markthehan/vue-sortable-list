import type { Ref } from 'vue';

export interface SortableMove {
  from: number;
  to: number;
}

export interface UseSortableOptions {
  /** Selector for the element that initiates dragging. Defaults to `[data-sortable-handle]`. */
  handleSelector?: string;
  /** Return true to temporarily disable dragging and keyboard reordering. */
  disabled?: () => boolean;
  /** Called after the array has been reordered. */
  onReorder?: (move: SortableMove) => void;
}

export interface UseSortableReturn {
  containerRef: Ref<HTMLElement | null>;
  draggingIndex: Ref<number | null>;
  overIndex: Ref<number | null>;
  startDrag: (index: number, event: PointerEvent) => void;
  onKeydown: (index: number, event: KeyboardEvent) => void;
  move: (from: number, to: number) => void;
}
