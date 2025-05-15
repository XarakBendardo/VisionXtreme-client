import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox } from "../../utils/Bbox";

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

    setFileNodeBboxes(state, action: PayloadAction<{ filePath: string; bboxes: Bbox[] }>) {
      const { filePath, bboxes } = action.payload;
      state.storage[filePath] = bboxes;
    },
  },
});

export const { addFile, setFileNodeBboxes } = bboxStorageSlice.actions;
export default bboxStorageSlice.reducer;
