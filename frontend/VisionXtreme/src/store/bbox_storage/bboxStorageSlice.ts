import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";

interface CurrentFileNodeState {
  filePath: string;
  fileURL: string;
  bboxes: Bbox[];
  selectedBboxes: Bbox[];
}

interface BBoxStorageState {
  storage: Record<string, Bbox[]>;
  currentFileNode: CurrentFileNodeState;
}

const initialState: BBoxStorageState = {
  storage: {},
  currentFileNode: {
    filePath: "",
    fileURL: "",
    bboxes: [],
    selectedBboxes: [],
  },
};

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
      state.currentFileNode.selectedBboxes = [];
    },

    addBboxToCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.currentFileNode.bboxes.push(action.payload.bbox);
      state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
    },

    removeBboxFromCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.currentFileNode.bboxes = state.currentFileNode.bboxes.filter((bbox) => bbox !== action.payload.bbox);
      state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
    },

    replaceBboxInCurrentFileNode: (state, action: PayloadAction<{ oldBbox: Bbox; newBbox: Bbox }>) => {
      const { oldBbox, newBbox } = action.payload;
      state.currentFileNode.bboxes = state.currentFileNode.bboxes.map((bbox) =>
        bboxEquals(bbox, oldBbox) ? newBbox : bbox
      );
      state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
    },

    selectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.currentFileNode.selectedBboxes.push(action.payload.bbox);
    },

    unselectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.currentFileNode.selectedBboxes = state.currentFileNode.selectedBboxes.filter(
        (bbox) => !bboxEquals(bbox, action.payload.bbox)
      );
    },

    selectAllBboxes: (state) => {
      state.currentFileNode.selectedBboxes = [...state.currentFileNode.bboxes];
    },

    unselectAllBboxes: (state) => {
      state.currentFileNode.selectedBboxes = [];
    },

    removeSelectedBboxes: (state) => {
      state.currentFileNode.bboxes = state.currentFileNode.bboxes.filter(
        (bbox) => !state.currentFileNode.selectedBboxes.some((bboxToRemove) => bboxEquals(bbox, bboxToRemove))
      );
      state.currentFileNode.selectedBboxes = [];
      state.storage[state.currentFileNode.filePath] = state.currentFileNode.bboxes;
    },

    removeAllCurrentFileNodeBboxes: (state) => {
      state.currentFileNode.bboxes = [];
      state.currentFileNode.selectedBboxes = [];
      state.storage[state.currentFileNode.filePath] = [];
    },
  },
});

export const bboxStorageActions = bboxStorageSlice.actions;
export default bboxStorageSlice.reducer;
