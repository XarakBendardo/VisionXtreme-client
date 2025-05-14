import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";

interface BBoxStorageState {
  storage: Record<string, Bbox[]>;
}

const initialState: BBoxStorageState = {
  storage: {},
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

    addBbox: (state, action: PayloadAction<{ filePath: string; bbox: Bbox }>) => {
      const { filePath, bbox } = action.payload;
      if (filePath in state.storage) {
        state.storage[filePath].push(bbox);
      }
    },

    replaceBbox: (state, action: PayloadAction<{ filePath: string; oldBbox: Bbox; newBbox: Bbox }>) => {
      const { filePath, oldBbox, newBbox } = action.payload;
      if (filePath in state.storage) {
        state.storage[filePath] = state.storage[filePath].map((b) => (bboxEquals(b, oldBbox) ? newBbox : b));
      }
    },

    removeBbox: (state, action: PayloadAction<{ filePath: string; bbox: Bbox }>) => {
      const { filePath, bbox } = action.payload;
      if (filePath in state.storage) {
        state.storage[filePath] = state.storage[filePath].filter((b) => !bboxEquals(b, bbox));
      }
    },

    removeBboxes(state, action: PayloadAction<{ filePath: string; bboxes: Bbox[] }>) {
      const { filePath, bboxes } = action.payload;
      if (filePath in state.storage) {
        state.storage[filePath] = state.storage[filePath].filter((b) => !bboxes.includes(b));
      }
    },

    removeAllFileNodeBboxes: (state, action: PayloadAction<{ filePath: string }>) => {
      const { filePath } = action.payload;
      if (filePath in state.storage) {
        state.storage[filePath] = [];
      }
    },
  },
});

export const { addFile, addBbox, replaceBbox, removeBbox, removeBboxes, removeAllFileNodeBboxes } =
  bboxStorageSlice.actions;
export default bboxStorageSlice.reducer;
