import { createSlice } from "@reduxjs/toolkit";

const textSlice = createSlice({
  name: "text",
  initialState: { value: "" },
  reducers: {
    textMove: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { textMove } = textSlice.actions;

export default textSlice.reducer;
