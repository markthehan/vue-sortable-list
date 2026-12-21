<script setup lang="ts" generic="T">
import { computed } from 'vue';
import { useSortable } from './useSortable';

const props = withDefaults(
  defineProps<{
    items: T[];
    itemKey?: (item: T, index: number) => string | number;
    disabled?: boolean;
    label?: string;
    handleSelector?: string;
  }>(),
  {
    itemKey: undefined,
    disabled: false,
    label: 'Sortable list',
    handleSelector: '[data-sortable-handle]',
  },
);

const emit = defineEmits<{
  reorder: [from: number, to: number];
  'update:items': [items: T[]];
}>();

const list = computed({
  get: () => props.items,
  set: (value: T[]) => emit('update:items', value),
});

const { containerRef, draggingIndex, overIndex, startDrag, onKeydown } = useSortable(list, {
  handleSelector: props.handleSelector,
  disabled: () => props.disabled,
  onReorder: ({ from, to }) => emit('reorder', from, to),
});
</script>

<template>
  <ul ref="containerRef" class="sortable-list" :aria-label="label">
    <li
      v-for="(item, index) in items"
      :key="itemKey ? itemKey(item, index) : index"
      class="sortable-list__item"
      :class="{
        'sortable-list__item--dragging': draggingIndex === index,
        'sortable-list__item--over': overIndex === index && draggingIndex !== index,
      }"
      :data-sortable-index="index"
      :aria-posinset="index + 1"
      :aria-setsize="items.length"
    >
      <button
        type="button"
        class="sortable-list__handle"
        data-sortable-handle
        :aria-label="`Move item ${index + 1}. Use arrow keys to reorder.`"
        :disabled="disabled"
        @pointerdown="startDrag(index, $event)"
        @keydown="onKeydown(index, $event)"
      >
        <slot name="handle" :index="index">::</slot>
      </button>
      <div class="sortable-list__content">
        <slot :item="item" :index="index" />
      </div>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.sortable-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;

  &__item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    border: 1px solid #d5d9e0;
    border-radius: 0.5rem;
    background: #fff;
    transition: border-color 120ms ease, opacity 120ms ease, transform 120ms ease;

    &--dragging {
      opacity: 0.6;
    }

    &--over {
      border-color: #2f6feb;
    }
  }

  &__handle {
    flex: none;
    padding: 0.25rem 0.5rem;
    border: 0;
    border-radius: 0.25rem;
    background: #eef1f5;
    color: #3c4450;
    font: inherit;
    cursor: grab;
    touch-action: none;

    &:focus-visible {
      outline: 2px solid #2f6feb;
      outline-offset: 2px;
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  &__content {
    flex: 1 1 auto;
    min-width: 0;
  }
}
</style>
