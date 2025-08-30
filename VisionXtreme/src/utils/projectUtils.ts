import { store } from "../store/store";
import { AnnotationStandardFormat, ProjectStatusInfo } from "../types";

export function putFilesInChunks(files: File[], maxFileCount: number, maxBodySize: number) {
    let currentChunk: File[] = [];
    const chunks = [];
    let bodySize = 0;
    let fileCount = 0;

    for (const file of files) {
        if (fileCount < maxFileCount && bodySize + file.size <= maxBodySize) {
            currentChunk.push(file);
            bodySize += file.size;
            fileCount++;
        } else {
            chunks.push(currentChunk);
            currentChunk = [file];
            fileCount = 1;
            bodySize = file.size;
        }
    }
    chunks.push(currentChunk);
    return chunks;
}

export function getUpdateAnnotationsInfo(): {
    [k: string]: AnnotationStandardFormat[];
} | null {
    const projectStorage = store.getState().projectStorage;
    if (projectStorage.changedFiles.length === 0) {
        return null;
    }
    return Object.fromEntries(
        projectStorage.changedFiles.map((fileName) => [
            fileName,
            projectStorage.storage[fileName].map((bbox) => ({
                classIdx: projectStorage.bboxMetadata.labels.indexOf(bbox.label),
                xLeft: bbox.startX,
                yLeft: bbox.startY,
                width: bbox.rectWidth,
                height: bbox.rectHeight,
            })),
        ]),
    );
}

export function isAnyProjectBlockingActionRunning(projectStatusInfo: ProjectStatusInfo) {
    return projectStatusInfo.isDetectionModelTrainingRunning || projectStatusInfo.isVlModelRunning;
}

export function downloadBlob(blob: Blob, name?: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    if (name) {
        a.download = name;
    }
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
}
