export interface FileUploadInfo {
    maxFileCount: number;
    maxFileSize: number;
    maxBodySize: number;
}

export interface Annotation {
    classIdx: number;
    xCenter: number;
    yCenter: number;
    width: number;
    height: number;
}

export interface EditedLabelInfo {
    originalValue: string;
    currentValue: string;
}

export interface FileNode {
    filePath: string;
    // fileURL: string;
    isDirectory: boolean;
    children: { [key: string]: FileNode };
}

export const NO_LABEL = "";
