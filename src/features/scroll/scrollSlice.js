import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  displayMode: "pagination", // or "infinite"
  page: 1,
  pageSize: 5,
  visibleCount: 5,
};

const scrollSlice = createSlice({
  name: "scroll",
  initialState,
  reducers: {
    setDisplayMode(state, action) {
      state.displayMode = action.payload;
      state.page = 1;
      state.visibleCount = state.pageSize;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    loadMore(state) {
      state.visibleCount += state.pageSize;
    },
  },
});

export const { setDisplayMode, setPage, loadMore } = scrollSlice.actions;
export default scrollSlice.reducer;
