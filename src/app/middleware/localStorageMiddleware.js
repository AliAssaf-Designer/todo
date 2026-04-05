export const localStorageMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  const todosActions = [
    "todos/addTodo",
    "todos/deleteTodo",
    "todos/toggleTodo",
    "todos/clearCompleted",
    "todos/addTodoAsync/fulfilled",
    "todos/editTodo",
    "todos/clearCompleted",
    "history/undo",
    "history/redo",
    "todos/fetchTodos/fulfilled",
    "theme/toggleTheme",
    "theme/setTheme",
    "filter/setSearch",
    "filter/setStatus",
    "filter/clearFilter",
  ];

  if (todosActions.includes(action.type)) {
    const state = store.getState();
    const todos = state.todos?.present?.list;
    const safeTodos = Array.isArray(todos) ? todos : [];
    localStorage.setItem("tasks", JSON.stringify(safeTodos));
    localStorage.setItem("theme", state.theme.theme);
    localStorage.setItem(
      "filter",
      JSON.stringify({
        search: state.filter.search,
        status: state.filter.status,
      }),
    );
  }
  return result;
};
