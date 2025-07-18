import { configureStore } from "@reduxjs/toolkit";
import bboxStorageReducer from "./slices/bboxStorageSlice";
import userStorageReducer from "./slices/userStorageSlice";

export const store = configureStore({
    reducer: {
        bboxStorage: bboxStorageReducer,
        userStorage: userStorageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
