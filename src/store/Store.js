import { configureStore } from "@reduxjs/toolkit";
import ReduxCounterReducer from "./slice/ReduxCounterSlice";

const store = configureStore({
  reducer: {
    ReduxCounter: ReduxCounterReducer,
  },
});

export default store;
