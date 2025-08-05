import { store } from "../store/store";
import { Annotation } from "../types";
import { Bbox } from "./Bbox";

export function bboxes2Annotations(bboxes: Bbox[]): Annotation[] {
    return bboxes.map((bbox) => bbox2Annotation(bbox));
}

export function annotations2Bboxes(annotations: Annotation[]): Bbox[] {
    return annotations.map((annotation) => annotation2Bbox(annotation));
}

export function bbox2Annotation(bbox: Bbox): Annotation {
    const labels = store.getState().bboxStorage.bboxMetadata.labels;
    return {
        classIdx: labels.indexOf(bbox.label),
        xCenter: bbox.startX,
        yCenter: bbox.startY,
        width: bbox.rectWidth,
        height: bbox.rectHeight,
    };
}

export function annotation2Bbox(annotation: Annotation): Bbox {
    const labels = store.getState().bboxStorage.bboxMetadata.labels;
    return {
        startX: annotation.xCenter,
        startY: annotation.yCenter,
        rectWidth: annotation.width,
        rectHeight: annotation.height,
        label: labels[annotation.classIdx],
        isSelected: false,
    };
}
