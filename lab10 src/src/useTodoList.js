// ref - реактивные данные, computed - вычисляемое свойство, watch - слежение за изменениями
import { ref, computed, watch } from "vue";

export function useTodoList() {
  const todos = ref(JSON.parse(localStorage.getItem("todos") || "[]"));

  // computed - пересчитывает, если что-то изменились внутри
  const remaining = computed(() => todos.value.filter((t) => !t.done).length);

  watch(todos, (v) => localStorage.setItem("todos", JSON.stringify(v)), {
    deep: true,
  });

  const add = (text) =>
    todos.value.push({ id: Date.now(), text: text, done: false });

  const remove = (id) => (todos.value = todos.value.filter((t) => t.id !== id));

  const edit = (id, text) => {
    const t = todos.value.find((t) => t.id === id);
    if (t) t.text = text;
  };

  return { todos, remaining, add, remove, edit };
}
