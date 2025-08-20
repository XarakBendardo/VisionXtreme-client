import { store } from "../store/store";
import { AnnotationStandardFormat } from "../types";
import { Bbox } from "./Bbox";

export function bboxes2Annotations(bboxes: Bbox[]): AnnotationStandardFormat[] {
    return bboxes.map((bbox) => bbox2Annotation(bbox));
}

export function annotations2Bboxes(annotations: AnnotationStandardFormat[]): Bbox[] {
    return annotations.map((annotation) => annotation2Bbox(annotation));
}

export function bbox2Annotation(bbox: Bbox): AnnotationStandardFormat {
    const labels = store.getState().projectStorage.bboxMetadata.labels;
    return {
        classIdx: labels.indexOf(bbox.label),
        xLeft: bbox.startX,
        yLeft: bbox.startY,
        width: bbox.rectWidth,
        height: bbox.rectHeight,
    };
}

export function annotation2Bbox(annotation: AnnotationStandardFormat): Bbox {
    const labels = store.getState().projectStorage.bboxMetadata.labels;
    return {
        startX: annotation.xLeft,
        startY: annotation.yLeft,
        rectWidth: annotation.width,
        rectHeight: annotation.height,
        label: labels[annotation.classIdx],
        isSelected: false,
    };
}
