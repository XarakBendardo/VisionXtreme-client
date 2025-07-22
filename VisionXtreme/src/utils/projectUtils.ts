import { store } from "../store/store";
import { Annotation } from "../types";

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
    console.log(chunks);
    return chunks;
}

export function getUpdateLabelsInfo(): {
    [k: string]: Annotation[];
} | null {
    const bboxStorage = store.getState().bboxStorage;
    if (bboxStorage.changedFiles.length === 0) {
        return null;
    }
    return Object.fromEntries(
        bboxStorage.changedFiles.map((fileName) => [
            fileName,
            bboxStorage.storage[fileName].map((bbox) => ({
                classIdx: bboxStorage.bboxMetadata.labels.indexOf(bbox.label),
                xCenter: bbox.startX,
                yCenter: bbox.startY,
                width: bbox.rectWidth,
                height: bbox.rectHeight,
            })),
        ]),
    );
}
