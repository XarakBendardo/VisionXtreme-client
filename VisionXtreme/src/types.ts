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
    isDirectory: boolean;
    children: { [key: string]: FileNode };
}

export interface ProjectStatusInfo {
    isVlModelRunning: boolean;
    isDetectionModelTrainingRunning: boolean;
}

export interface Base64EncodedDetectionModelTrainingResults {
    results: string;
    labels: string;
    confusionMatrix: string;
    trainBatches: string[];
}

export interface TrainingInfo {
    epochsCount: number;
}

export interface PopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const NO_LABEL = "";
