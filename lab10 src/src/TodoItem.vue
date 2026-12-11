<!-- Секция, где пишется логика компонента -->
<script setup>
// Макрос компилятора
defineProps({ todo: Object });

// defineEmits - макрос (возвращает функцию emit, потом её в константу emit)
const emit = defineEmits(["edit", "remove"]);

function onEdit(todo) {
  // константа text - то, что вернул промпт
  const text = prompt("Изменить задачу", todo.text);
  if (text) emit("edit", todo.id, text);
}
</script>

<!-- Секция шаблона Vue-компонента -->
<template>
  <li>
    <input type="checkbox" v-model="todo.done" />
    <span
      v-bind:style="{ textDecoration: todo.done ? 'line-through' : 'none' }"
      >{{ todo.text }}</span
    >
    <button v-on:click="onEdit(todo)">Изменить</button>
    <button v-on:click="emit('remove', todo.id)">Удалить</button>
  </li>
</template>
