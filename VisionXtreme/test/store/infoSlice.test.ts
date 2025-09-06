import infoStorageReducer, { infoStorageActions } from "../../src/store/slices/infoSlice";

describe("showMessage", () => {
    const initialState = {
        showInfoPopup: false,
        infoMessage: "",
        confirmAction: undefined,
    };

    // message
    it("changes showInfoPopup to true and correctly updates the message", () => {
        const action = infoStorageActions.showMessage({ message: "TEST_MESSAGE" });

        const updatedState = infoStorageReducer(initialState, action);

        expect(updatedState.showInfoPopup).toBe(true);
        expect(updatedState.infoMessage).toEqual("TEST_MESSAGE");
    });

    // confirmAction
    it("sets the confirmAction to provided funtion", () => {
        const confirmAction = () => {};
        const action = infoStorageActions.showMessage({ message: "TEST_MESSAGE", confirmAction });

        const updatedState = infoStorageReducer(initialState, action);

        expect(updatedState.confirmAction).toBeDefined();
        expect(updatedState.confirmAction).toBe(confirmAction);
    });
});

describe("hideMessage", () => {
    it("changes showInfoPopup to false and clears the message", () => {
        const initialState = {
            showInfoPopup: true,
            infoMessage: "TEST_MESSAGE",
            confirmAction: () => {},
        };
        const action = infoStorageActions.hideMessage();

        const updatedState = infoStorageReducer(initialState, action);

        expect(updatedState.showInfoPopup).toBe(false);
        expect(updatedState.infoMessage).toEqual("");
        expect(updatedState.confirmAction).toBeUndefined();
    });
});
