import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CurrentFileNodeState {
  filePath: string;
  bboxes: string[];
}

const initialState: CurrentFileNodeState = {
  filePath: "",
  bboxes: [],
};

const currentFileNodeSlice = createSlice({
  name: "currentFileNode",
  initialState,
  reducers: {
    setCurrentFileNode: (state, action: PayloadAction<{ filePath: string; bboxes: string[] }>) => {
      const { filePath, bboxes } = action.payload;
      state.filePath = filePath;
      state.bboxes = bboxes;
    },
  },
});

export const { setCurrentFileNode } = currentFileNodeSlice.actions;
export const currentFileNodeReducer = currentFileNodeSlice.reducer;
