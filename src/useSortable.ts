import { ref, type Ref } from 'vue';
import type { UseSortableOptions, UseSortableReturn } from './types';

/**
 * Pointer- and keyboard-driven reordering for a flat array.
 * Items in the DOM must expose `data-sortable-index` and a handle matching
 * `handleSelector`. Arrow Up/Down on a focused handle moves the item by one slot.
 */
export function useSortable<T>(
  items: Ref<T[]>,
  options: UseSortableOptions = {},
): UseSortableReturn {
  const containerRef = ref<HTMLElement | null>(null);
  const draggingIndex = ref<number | null>(null);
  const overIndex = ref<number | null>(null);
  const handleSelector = options.handleSelector ?? '[data-sortable-handle]';

  function move(from: number, to: number): void {
    if (from === to) return;
    const length = items.value.length;
    if (from < 0 || to < 0 || from >= length || to >= length) return;
    const next = items.value.slice();
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    items.value = next;
    options.onReorder?.({ from, to });
  }

  function indexFromPoint(target: EventTarget | null): number | null {
    const container = containerRef.value;
    if (!container || !(target instanceof Element)) return null;
    const item = target.closest<HTMLElement>('[data-sortable-index]');
    if (!item || !container.contains(item)) return null;
    const index = Number(item.dataset.sortableIndex);
    return Number.isInteger(index) ? index : null;
  }

  function detach(): void {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', finish);
    window.removeEventListener('pointercancel', cancel);
  }

  function finish(): void {
    const from = draggingIndex.value;
    const to = overIndex.value;
    detach();
    draggingIndex.value = null;
    overIndex.value = null;
    if (from !== null && to !== null) move(from, to);
  }

  function cancel(): void {
    detach();
    draggingIndex.value = null;
    overIndex.value = null;
  }

  function onPointerMove(event: PointerEvent): void {
    const index = indexFromPoint(document.elementFromPoint(event.clientX, event.clientY));
    if (index !== null) overIndex.value = index;
  }

  function startDrag(index: number, event: PointerEvent): void {
    if (options.disabled?.()) return;
    const origin = event.target instanceof Element ? event.target : null;
    if (!origin || !origin.closest(handleSelector)) return;
    if (draggingIndex.value !== null) return;
    event.preventDefault();
    draggingIndex.value = index;
    overIndex.value = index;
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', cancel);
  }

  function onKeydown(index: number, event: KeyboardEvent): void {
    if (options.disabled?.()) return;
    const target = event.target instanceof Element ? event.target : null;
    if (!target || !target.closest(handleSelector)) return;
    const step = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
    if (step === 0) return;
    const next = index + step;
    if (next < 0 || next >= items.value.length) return;
    event.preventDefault();
    move(index, next);
    requestAnimationFrame(() => {
      const handle = containerRef.value?.querySelector<HTMLElement>(
        `[data-sortable-index="${next}"] ${handleSelector}`,
      );
      handle?.focus();
    });
  }

  return { containerRef, draggingIndex, overIndex, startDrag, onKeydown, move };
}
