import { configureStore } from "@reduxjs/toolkit";
import projectStorageReducer from "./slices/projectStorageSlice";
import userStorageReducer from "./slices/userStorageSlice";
import networkInfoReducer from "./slices/networkInfoSlice";
import infoStorageReducer from "./slices/infoSlice";

export const store = configureStore({
    reducer: {
        projectStorage: projectStorageReducer,
        userStorage: userStorageReducer,
        networkInfo: networkInfoReducer,
        info: infoStorageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
