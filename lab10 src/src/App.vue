<!-- Секция, где пишется логика компонента -->
<script setup>
// ref - функция
import { ref } from "vue";
import { useTodoList } from "./useTodoList.js";
import TodoItem from "./TodoItem.vue";

const { todos, remaining, add, remove, edit } = useTodoList();
const text = ref("");

function submit() {
  if (!text.value.trim()) return;
  add(text.value.trim());
  text.value = "";
}
</script>

<!-- Секция шаблона Vue-компонента -->
<template>
  <h1>Todo</h1>
  <input v-model="text" />
  <button v-on:click="submit">Добавить</button>
  <p>Осталось: {{ remaining }}</p>
  <ul>
    <TodoItem
      v-for="t in todos"
      v-bind:key="t.id"
      v-bind:todo="t"
      @edit="edit"
      @remove="remove"
    />
  </ul>
</template>
