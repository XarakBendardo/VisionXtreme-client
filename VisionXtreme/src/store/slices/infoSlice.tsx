import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InfoSlice {
    showInfoPopup: boolean;
    infoMessage: string;
}

const initialState: InfoSlice = {
    showInfoPopup: false,
    infoMessage: "",
};

const infoStorageSlice = createSlice({
    name: "infoStorage",
    initialState,
    reducers: {
        showMessage: (state, action: PayloadAction<{ message: string }>) => {
            state.showInfoPopup = true;
            state.infoMessage = action.payload.message;
        },

        hideMessage: (state) => {
            state.showInfoPopup = false;
            state.infoMessage = "";
        },
    },
});

export const infoStorageActions = infoStorageSlice.actions;
export default infoStorageSlice.reducer;
