export interface FileUploadInfo {
    maxFileCount: number;
    maxFileSize: number;
    maxBodySize: number;
}

export interface AnnotationStandardFormat {
    classIdx: number;
    xLeft: number;
    yLeft: number;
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

export interface ProjectVLModelStatus {
    isModelRunning: boolean;
}

export const NO_LABEL = "";
