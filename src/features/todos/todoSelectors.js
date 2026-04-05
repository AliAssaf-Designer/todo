import { createSelector } from "@reduxjs/toolkit";
import { selectFilteredTodos } from "../filter/filterSelectors";

export const selectVisibleTodos = createSelector(
  [
    selectFilteredTodos,
    (state) => state.scroll.displayMode,
    (state) => state.scroll.page,
    (state) => state.scroll.pageSize,
    (state) => state.scroll.visibleCount,
  ],
  (todos, mode, page, pageSize, visibleCount) => {
    if (mode === "pagination") {
      const start = (page - 1) * pageSize;
      return todos.slice(start, start + pageSize);
    }

    if (mode === "infinite") {
      return todos.slice(0, visibleCount);
    }

    return todos;
  },
);
