import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";
import { EditedLabelInfo, FileNode, NO_LABEL } from "../../types";

interface CurrentFileNodeState {
    filePath: string;
    fileURL: string;
    bboxes: Bbox[];
}

interface BboxMetadataState {
    labels: string[];
    labelColors: string[];
}

interface BBoxStorageState {
    storage: Record<string, Bbox[]>;
    changedFiles: string[];
    currentFileNode: CurrentFileNodeState;
    bboxMetadata: BboxMetadataState;
    fileNodeTree: Record<string, FileNode>;
}

const initialState: BBoxStorageState = {
    storage: {},
    changedFiles: [],
    currentFileNode: {
        filePath: "",
        fileURL: "",
        bboxes: [],
    },
    bboxMetadata: {
        labels: ["label1", "label2", "label3", "label4", "label5", "label6", "label7", "Unknown"],
        labelColors: ["red", "green", "blue", "yellow", "violet", "aqua", "grey"],
    },
    fileNodeTree: {},
};

function markCurrentFileNodeAsChanged(state: BBoxStorageState) {
    if (!state.changedFiles.includes(state.currentFileNode.filePath)) {
        state.changedFiles.push(state.currentFileNode.filePath);
    }
}

const bboxStorageSlice = createSlice({
    name: "bboxStorage",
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

        applyLabelModifications: (state, action: PayloadAction<{ modificationInfo: EditedLabelInfo[] }>) => {
            state.bboxMetadata.labels = action.payload.modificationInfo
                .filter((labelInfo) => labelInfo.currentValue !== NO_LABEL) // deleted
                .map((labelInfo) => labelInfo.currentValue); // updated and new

            //@TODO maybe replacement object should be payload here
            const replacements = Object.fromEntries(
                action.payload.modificationInfo.map((labelInfo) => [labelInfo.originalValue, labelInfo.currentValue]),
            );
            for (const fileName in state.storage) {
                state.storage[fileName] = state.storage[fileName].filter(
                    (bbox) => replacements[bbox.label] !== NO_LABEL,
                );

                for (const bbox of state.storage[fileName]) {
                    const replacement = replacements[bbox.label];
                    if (bbox.label !== replacement) {
                        bbox.label = replacement;
                    }
                }
            }
            state.currentFileNode.bboxes = state.storage[state.currentFileNode.filePath] || [];
        },

        setFileNodeTree(state, action: PayloadAction<{ fileTree: Record<string, FileNode> }>) {
            state.fileNodeTree = action.payload.fileTree;
        },
    },
});

export const bboxStorageActions = bboxStorageSlice.actions;
export default bboxStorageSlice.reducer;
