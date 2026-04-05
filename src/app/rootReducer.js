import { combineReducers } from "@reduxjs/toolkit";

import todoReducer from "../features/todos/todoSlice";
import themeReducer from "../features/theme/themeSlice";
import filterReducer from "../features/filter/filterSlice";
import scrollReducer from "../features/scroll/scrollSlice";

import { undoable } from "./undoable";

const rootReducer = combineReducers({
  todos: undoable(todoReducer),
  theme: themeReducer,
  filter: filterReducer,
  scroll: scrollReducer,
});

export default rootReducer;
