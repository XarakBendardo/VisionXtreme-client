import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NetworkInfoSlice {
    maxFileCount: number;
    maxBodySize: number;
    maxFileSize: number;
}

const initialState: NetworkInfoSlice = {
    maxFileCount: 10,
    maxBodySize: 1024 * 1024,
    maxFileSize: 1024 * 1024,
};

const networkInfoSlice = createSlice({
    name: "networkInfo",
    initialState,
    reducers: {
        setNetworkInfo: (state, action: PayloadAction<{ networkInfo: NetworkInfoSlice }>) => {
            state.maxFileCount = action.payload.networkInfo.maxFileCount;
            state.maxBodySize = action.payload.networkInfo.maxBodySize;
            state.maxFileSize = action.payload.networkInfo.maxFileSize;
        },
    },
});

export const networkInfoActions = networkInfoSlice.actions;
export default networkInfoSlice.reducer;
