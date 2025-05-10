import { configureStore } from "@reduxjs/toolkit";
import bboxStorageReducer from "./bbox_storage/bboxStorageSlice";
import { currentFileNodeReducer } from "./current_filenode/currentFileNodeSlice";

export const store = configureStore({
  reducer: {
    bboxStorage: bboxStorageReducer,
    currentFileNode: currentFileNodeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
