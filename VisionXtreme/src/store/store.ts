import { configureStore } from "@reduxjs/toolkit";
import bboxStorageReducer from "./slices/bboxStorageSlice";
import userStorageReducer from "./slices/userStorageSlice";
import networkInfoReducer from "./slices/networkInfoSlice";
import infoStorageReducer from "./slices/infoSlice";

export const store = configureStore({
    reducer: {
        bboxStorage: bboxStorageReducer,
        userStorage: userStorageReducer,
        networkInfo: networkInfoReducer,
        info: infoStorageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
