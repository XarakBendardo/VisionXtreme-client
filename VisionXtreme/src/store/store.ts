import { configureStore } from "@reduxjs/toolkit";
import bboxStorageReducer from "./bbox_storage/bboxStorageSlice";
import userStorageReducer from "./user_storage/userStorageSlice";

export const store = configureStore({
    reducer: {
        bboxStorage: bboxStorageReducer,
        userStorage: userStorageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
