import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface InfoSlice {
    showInfoPopup: boolean;
    infoMessage: string;
    confirmAction?: () => void;
}

const initialState: InfoSlice = {
    showInfoPopup: false,
    infoMessage: "",
};

const infoStorageSlice = createSlice({
    name: "infoStorage",
    initialState,
    reducers: {
        showMessage: (state, action: PayloadAction<{ message: string; confirmAction?: () => void }>) => {
            state.showInfoPopup = true;
            state.infoMessage = action.payload.message;
            state.confirmAction = action.payload.confirmAction;
        },

        hideMessage: (state) => {
            state.showInfoPopup = false;
            state.infoMessage = "";
            state.confirmAction = undefined;
        },
    },
});

export const infoStorageActions = infoStorageSlice.actions;
export default infoStorageSlice.reducer;
