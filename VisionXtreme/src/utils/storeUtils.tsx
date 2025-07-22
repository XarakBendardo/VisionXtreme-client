import { store } from "../store/store";

export function getLabelName(labelIdx: number): string {
    const state = store.getState();
    const labelNames = state.bboxStorage.bboxMetadata.labels;
    if (labelIdx < 0 || labelIdx >= labelNames.length) {
        return "Unknown";
    }
    return labelNames[labelIdx];
}
