import { configureStore } from '@reduxjs/toolkit';
import bboxStorageReducer from './bbox_storage/bboxStorageSlice';

export const store = configureStore({
    reducer: {
        bboxStorage: bboxStorageReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
