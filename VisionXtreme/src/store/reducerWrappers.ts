import { infoStorageActions } from "./slices/infoSlice";
import { store } from "./store";

export function showMessage(message: string) {
    store.dispatch(infoStorageActions.showMessage({ message }));
}
