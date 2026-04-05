import { createSelector } from "@reduxjs/toolkit";
// Selectors أساسية لاستخراج البيانات من الحالة العامة للتطبيق
const selectTodos = (state) => state.todos.present.list || [];
const selectSearch = (state) => state.filter.search;
const selectStatus = (state) => state.filter.status;

// selector محسن (memoized) لاستخراج المهام المفلترة بناءً على النص والحالة
export const selectFilteredTodos = createSelector(
  [selectTodos, selectSearch, selectStatus],
  (todos, search, status) => {
    let result = todos;

    // فلترة حسب النص
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter((todo) => todo.text.toLowerCase().includes(lower));
    }

    // فلترة حسب الحالة
    if (status === "completed") {
      result = result.filter((todo) => todo.completed);
    }
    if (status === "active") {
      result = result.filter((todo) => !todo.completed);
    }

    return result;
  },
);
