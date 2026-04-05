import { createSlice } from "@reduxjs/toolkit";

const savedFilter = JSON.parse(localStorage.getItem("filter"));
const initialState = {
  search: savedFilter?.search || "",
  status: savedFilter?.status || "all",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    clearFilter(state) {
      state.search = "";
      state.status = "all";
    },
  },
});

export const { setSearch, setStatus, clearFilter } = filterSlice.actions;
export default filterSlice.reducer;
