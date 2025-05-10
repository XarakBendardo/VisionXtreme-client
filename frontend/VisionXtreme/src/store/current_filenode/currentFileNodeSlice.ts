import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FileNode } from "../../utils/FileNode";
import { Bbox } from "../../utils/Bbox";

interface CurrentFileNodeState {
  //   type: string;
  filePath: string;
  fileURL: string;
  bboxes: Bbox[];
}

const initialState: CurrentFileNodeState = {
  //   type: "dir",
  filePath: "",
  fileURL: "",
  bboxes: [],
};

const currentFileNodeSlice = createSlice({
  name: "currentFileNode",
  initialState,
  reducers: {
    setCurrentFileNode: (state, action: PayloadAction<{ filePath: string; fileURL: string; bboxes: Bbox[] }>) => {
      state.filePath = action.payload.filePath;
      state.fileURL = action.payload.fileURL;
      state.bboxes = action.payload.bboxes;
    },
  },
});

export const { setCurrentFileNode } = currentFileNodeSlice.actions;
export const currentFileNodeReducer = currentFileNodeSlice.reducer;
