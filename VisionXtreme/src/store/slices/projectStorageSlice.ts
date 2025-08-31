import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";
import { Base64EncodedDetectionModelTrainingResults, FileNode, ProjectStatusInfo } from "../../types";

interface CurrentFileNodeState {
    filePath: string;
    fileURL: string;
    bboxes: Bbox[];
}

interface BboxMetadataState {
    labels: string[];
    labelColors: string[];
}

interface ProjectStorageState {
    storage: Record<string, Bbox[]>;
    changedFiles: string[];
    currentFileNode: CurrentFileNodeState;
    bboxMetadata: BboxMetadataState;
    fileNodeTree: Record<string, FileNode>;
    projectStatusInfo: ProjectStatusInfo;
    trainingResults: Base64EncodedDetectionModelTrainingResults | null;
}

const initialState: ProjectStorageState = {
    storage: {},
    changedFiles: [],
    currentFileNode: {
        filePath: "",
        fileURL: "",
        bboxes: [],
    },
    bboxMetadata: {
        labels: [],
        labelColors: ["red", "green", "blue", "yellow", "violet", "aqua", "grey", "orange", "black"],
    },
    fileNodeTree: {},
    projectStatusInfo: {
        isVlModelRunning: false,
        isDetectionModelTrainingRunning: false,
    },
    trainingResults: null,
};

function markCurrentFileNodeAsChanged(state: ProjectStorageState) {
    if (!state.changedFiles.includes(state.currentFileNode.filePath)) {
        state.changedFiles.push(state.currentFileNode.filePath);
    }
}

const projectStorageSlice = createSlice({
    name: "projectStorage",
    initialState,
    reducers: {
        addFile: (state, action: PayloadAction<{ filePath: string }>) => {
            const { filePath } = action.payload;
            if (!(filePath in state.storage)) {
                state.storage[filePath] = [];
            }
        },

        setCurrentFileNode: (state, action: PayloadAction<{ filePath: string; fileURL: string; bboxes: Bbox[] }>) => {
            state.currentFileNode.filePath = action.payload.filePath;
            state.currentFileNode.fileURL = action.payload.fileURL;
            state.currentFileNode.bboxes = action.payload.bboxes;
        },

        addBboxToCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
            state.currentFileNode.bboxes.push(action.payload.bbox);
            state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
            markCurrentFileNodeAsChanged(state);
        },

        removeBboxFromCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.filter((bbox) => bbox !== action.payload.bbox);
            state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
            markCurrentFileNodeAsChanged(state);
        },

        replaceBboxInCurrentFileNode: (state, action: PayloadAction<{ oldBbox: Bbox; newBbox: Bbox }>) => {
            const { oldBbox, newBbox } = action.payload;
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) =>
                bboxEquals(bbox, oldBbox) ? newBbox : bbox,
            );
            state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
            markCurrentFileNodeAsChanged(state);
        },

        selectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) =>
                bboxEquals(bbox, action.payload.bbox) ? { ...bbox, isSelected: true } : bbox,
            );
        },

        unselectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) =>
                bboxEquals(bbox, action.payload.bbox) ? { ...bbox, isSelected: false } : bbox,
            );
        },

        selectAllBboxes: (state) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) => ({ ...bbox, isSelected: true }));
        },

        unselectAllBboxes: (state) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) => ({ ...bbox, isSelected: false }));
        },

        removeSelectedBboxes: (state) => {
            state.currentFileNode.bboxes = state.currentFileNode.bboxes.filter((bbox) => !bbox.isSelected);
            state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
            markCurrentFileNodeAsChanged(state);
        },

        removeAllCurrentFileNodeBboxes: (state) => {
            state.currentFileNode.bboxes = [];
            state.storage[state.currentFileNode.filePath] = [];
            markCurrentFileNodeAsChanged(state);
        },

        clearAllBboxes: (state) => {
            state.storage = {};
            state.changedFiles = [];
            state.currentFileNode.bboxes = [];
        },

        setFileNodeBboxes: (state, action: PayloadAction<{ filePath: string; bboxes: Bbox[] }>) => {
            state.storage[action.payload.filePath] = action.payload.bboxes;
        },

        setLabels: (state, action: PayloadAction<{ labels: string[] }>) => {
            state.bboxMetadata.labels = action.payload.labels;
        },

        clearChangedFiles: (state) => {
            state.changedFiles = [];
        },

        addLabel: (state, action: PayloadAction<{ label: string }>) => {
            state.bboxMetadata.labels.push(action.payload.label);
        },

        updateLabel: (state, action: PayloadAction<{ oldLabel: string; newLabel: string }>) => {
            state.bboxMetadata.labels = state.bboxMetadata.labels.map((l) =>
                l === action.payload.oldLabel ? action.payload.newLabel : l,
            );
        },

        removeLabel: (state, action: PayloadAction<{ label: string }>) => {
            state.bboxMetadata.labels = state.bboxMetadata.labels.filter((l) => l !== action.payload.label);
        },

        setFileNodeTree(state, action: PayloadAction<{ fileTree: Record<string, FileNode> }>) {
            state.fileNodeTree = action.payload.fileTree;
        },

        setVlModelIsRunning(state, action: PayloadAction<{ isRunning: boolean }>) {
            state.projectStatusInfo.isVlModelRunning = action.payload.isRunning;
        },

        setDetectionModelTrainingIsRunning(state, action: PayloadAction<{ isRunning: boolean }>) {
            state.projectStatusInfo.isDetectionModelTrainingRunning = action.payload.isRunning;
        },

        setProjectStatusInfo(state, action: PayloadAction<{ info: ProjectStatusInfo }>) {
            state.projectStatusInfo = action.payload.info;
        },

        setTrainingResults(
            state,
            action: PayloadAction<{ results: Base64EncodedDetectionModelTrainingResults | null }>,
        ) {
            state.trainingResults = action.payload.results;
        },

        resetProjectState(state) {
            Object.assign(state, initialState);
        },
    },
});

export const projectStorageActions = projectStorageSlice.actions;
export default projectStorageSlice.reducer;
