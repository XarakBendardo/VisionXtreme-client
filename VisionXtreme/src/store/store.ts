import { configureStore } from "@reduxjs/toolkit";
import bboxStorageReducer from "./slices/bboxStorageSlice";
import userStorageReducer from "./slices/userStorageSlice";
import networkInfoReducer from "./slices/networkInfoSlice";

export const store = configureStore({
    reducer: {
        bboxStorage: bboxStorageReducer,
        userStorage: userStorageReducer,
        networkInfo: networkInfoReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
