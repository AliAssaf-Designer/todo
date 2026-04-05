import { createSelector } from "@reduxjs/toolkit";

const selectTodos = (state) => state.todos.present.list;

export const selectTodosStats = createSelector([selectTodos], (todos) => {
  let completed = 0;
  for (let i = 0; i < todos.length; i++) {
    if (todos[i].completed) completed++;
  }
  const total = todos.length;
  const active = total - completed;

  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, active, progress };
});
