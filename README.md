# vue-sortable-list

A small Vue 3 sortable list built around one composable and one thin component.

## What and why

Drag-and-drop libraries often pull in large dependencies, custom virtual DOM
renderers, or their own state layer. This project keeps reordering local: you
own the array, `useSortable` owns the pointer and keyboard interactions, and
`SortableList.vue` is an optional wrapper for the common case. It supports
pointer dragging, Arrow Up/Down reordering from the focused handle, and
`v-model:items` with the original array untouched (a new array is emitted).

## Install

Requires Vue 3.4 or newer.

```sh
npm install vue-sortable-list
```

## Usage

### Component

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { SortableList } from 'vue-sortable-list';

interface Task {
  id: number;
  title: string;
}

const tasks = ref<Task[]>([
  { id: 1, title: 'Write release notes' },
  { id: 2, title: 'Review open pull requests' },
  { id: 3, title: 'Triage incoming issues' },
]);

function onReorder(from: number, to: number) {
  console.log(`Moved ${from} -> ${to}`);
}
</script>

<template>
  <SortableList
    v-model:items="tasks"
    :item-key="(task) => task.id"
    label="Task priority"
    @reorder="onReorder"
  >
    <template #default="{ item }">
      {{ item.title }}
    </template>
  </SortableList>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `T[]` | required | Current list order. Use `v-model:items` to receive updates. |
| `itemKey` | `(item: T, index: number) => string \| number` | `undefined` | Stable key for each row. Falls back to the item index. |
| `disabled` | `boolean` | `false` | Disables the handle and keyboard reordering. |
| `label` | `string` | `'Sortable list'` | Accessible name applied to the list element. |
| `handleSelector` | `string` | `'[data-sortable-handle]'` | Selector for the drag handle inside the component. |

### Slots

| Slot | Props | Description |
| --- | --- | --- |
| `default` | `{ item: T, index: number }` | Row content. |
| `handle` | `{ index: number }` | Optional custom handle content. The button element stays provided by the component. |

### Events

- `update:items(items: T[])` — new array after a reorder.
- `reorder(from: number, to: number)` — indices involved in the completed move.

### Composable

Use `useSortable` when you need your own markup. Mark each row with
`data-sortable-index` and give the handle `data-sortable-handle`:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { useSortable } from 'vue-sortable-list';

const steps = ref(['Draft', 'Review', 'Publish']);
const { containerRef, draggingIndex, overIndex, startDrag, onKeydown } = useSortable(steps);
</script>

<template>
  <ol ref="containerRef">
    <li
      v-for="(step, index) in steps"
      :key="step"
      :data-sortable-index="index"
      :aria-current="draggingIndex === index || overIndex === index ? 'true' : undefined"
    >
      <button
        type="button"
        data-sortable-handle
        @pointerdown="startDrag(index, $event)"
        @keydown="onKeydown(index, $event)"
      >
        Move {{ step }}
      </button>
      {{ step }}
    </li>
  </ol>
</template>
```

## Layout

```text
src/
  index.ts          public exports
  types.ts          shared option and return types
  useSortable.ts    pointer and keyboard reordering logic
  SortableList.vue  styled list wrapper with props, slots, and events
```

## License

MIT © 2026 Clara Moreau
