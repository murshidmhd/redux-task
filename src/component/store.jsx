import { configureStore } from "@reduxjs/toolkit";
import textReducer from "./textSlice";

const store = configureStore({
  reducer: {
    textMove: textReducer, // key = slice name, value = reducer
  },
});

export default store;
