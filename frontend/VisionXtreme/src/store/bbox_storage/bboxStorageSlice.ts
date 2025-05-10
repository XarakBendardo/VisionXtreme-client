import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox } from "../../utils/Bbox";

interface BBoxStorageState {
  storage: Map<string, Bbox[]>;
}

const initialState: BBoxStorageState = {
  storage: new Map<string, Bbox[]>(),
};

const bboxStorageSlice = createSlice({
  name: "bboxStorage",
  initialState,
  reducers: {
    addFile: (state, action: PayloadAction<{ filePath: string }>) => {
      const { filePath } = action.payload;
      if (!state.storage.has(filePath)) {
        state.storage.set(filePath, []);
      }
    },

    addBbox: (state, action: PayloadAction<{ filePath: string; bbox: Bbox }>) => {
      const { filePath, bbox } = action.payload;
      const bboxes = state.storage.get(filePath);
      if (bboxes) {
        bboxes.push(bbox);
      }
    },

    replaceBbox: (state, action: PayloadAction<{ filePath: string; oldBbox: Bbox; newBbox: Bbox }>) => {
      const { filePath, oldBbox, newBbox } = action.payload;
      const bboxes = state.storage.get(filePath);
      if (bboxes) {
        state.storage.set(
          filePath,
          bboxes.map((b) => (b === oldBbox ? newBbox : b))
        );
      }
    },

    removeBbox: (state, action: PayloadAction<{ filePath: string; bbox: Bbox }>) => {
      const { filePath, bbox } = action.payload;
      const bboxes = state.storage.get(filePath);
      if (bboxes) {
        state.storage.set(
          filePath,
          bboxes.filter((b) => b !== bbox)
        );
      }
    },

    removeAllFileNodeBboxes: (state, action: PayloadAction<{ filePath: string }>) => {
      const { filePath } = action.payload;
      if (state.storage.has(filePath)) {
        state.storage.set(filePath, []);
      }
    },
  },
});

export const { addFile, addBbox, replaceBbox, removeBbox, removeAllFileNodeBboxes } = bboxStorageSlice.actions;
export default bboxStorageSlice.reducer;
