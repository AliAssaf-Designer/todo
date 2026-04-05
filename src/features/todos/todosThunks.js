import { nanoid, createAsyncThunk } from "@reduxjs/toolkit";
import { fakeFetchTodos, fakeAddTodo } from "./services/fakeTodosApi";

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const todos = await fakeFetchTodos();
  return todos;
});

export const addTodoAsync = createAsyncThunk(
  "todos/addTodoAsync",
  async (text, { rejectWithValue }) => {
    try {
      const todo = {
        id: nanoid(),
        text,
        completed: false,
      };
      const response = await fakeAddTodo(todo);
      return response;
    } catch (error) {
      return rejectWithValue("Filed to add todo" + error.message);
    }
  },
);
