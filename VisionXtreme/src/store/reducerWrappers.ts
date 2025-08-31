import { infoStorageActions } from "./slices/infoSlice";
import { store } from "./store";

export function showMessage(message: string, onConfirm?: () => void) {
    store.dispatch(infoStorageActions.showMessage({ message, confirmAction: onConfirm }));
}
