import { createSlice } from "@reduxjs/toolkit";
import { fetchTodos, addTodoAsync } from "./todosThunks";

const initialState = {
  list: [],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    toggleTodo(state, action) {
      const todo = state.list.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
    clearCompleted(state) {
      state.list = state.list.filter((todo) => !todo.completed);
    },
    deleteTodo(state, action) {
      state.list = state.list.filter((todo) => todo.id !== action.payload);
    },

    editTodo(state, action) {
      const { id, text } = action.payload;
      const todo = state.list.find((todo) => todo.id === id);
      if (todo && text.trim().length >= 2) {
        todo.text = text;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.status = "failed";
        state.error = "Failed to fetch todos" + action.error.message;
      })

      .addCase(addTodoAsync.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list.push(action.payload);
      })
      .addCase(addTodoAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export const { addTodo, deleteTodo, toggleTodo, clearCompleted, editTodo } =
  todoSlice.actions;
export default todoSlice.reducer;
