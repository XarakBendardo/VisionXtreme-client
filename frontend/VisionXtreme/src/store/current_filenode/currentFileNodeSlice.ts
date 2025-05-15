import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";
import { remove } from "lodash";

interface CurrentFileNodeState {
  filePath: string;
  fileURL: string;
  bboxes: Bbox[];
  selectedBboxes: Bbox[];
}

const initialState: CurrentFileNodeState = {
  filePath: "",
  fileURL: "",
  bboxes: [],
  selectedBboxes: [],
};

const currentFileNodeSlice = createSlice({
  name: "currentFileNode",
  initialState,
  reducers: {
    setCurrentFileNode: (state, action: PayloadAction<{ filePath: string; fileURL: string; bboxes: Bbox[] }>) => {
      state.filePath = action.payload.filePath;
      state.fileURL = action.payload.fileURL;
      state.bboxes = action.payload.bboxes;
      state.selectedBboxes = [];
    },

    addBboxToCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.bboxes.push(action.payload.bbox);
    },

    removeBboxFromCurrentFileNode: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.bboxes = state.bboxes.filter((bbox) => bbox !== action.payload.bbox);
    },

    replaceBboxInCurrentFileNode: (state, action: PayloadAction<{ oldBbox: Bbox; newBbox: Bbox }>) => {
      const { oldBbox, newBbox } = action.payload;
      state.bboxes = state.bboxes.map((bbox) => (bboxEquals(bbox, oldBbox) ? newBbox : bbox));
    },

    selectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.selectedBboxes.push(action.payload.bbox);
    },

    unselectBbox: (state, action: PayloadAction<{ bbox: Bbox }>) => {
      state.selectedBboxes = state.selectedBboxes.filter((bbox) => !bboxEquals(bbox, action.payload.bbox));
    },

    selectAllBboxes: (state) => {
      state.selectedBboxes = [...state.bboxes];
    },

    unselectAllBboxes: (state) => {
      state.selectedBboxes = [];
    },

    removeSelectedBboxes: (state) => {
      state.bboxes = state.bboxes.filter(
        (bbox) => !state.selectedBboxes.some((bboxToRemove) => bboxEquals(bbox, bboxToRemove))
      );
      state.selectedBboxes = [];
    },

    removeAllCurrentFileNodeBboxes: (state) => {
      state.bboxes = [];
      state.selectedBboxes = [];
    },
  },
});

export const {
  setCurrentFileNode,
  addBboxToCurrentFileNode,
  removeBboxFromCurrentFileNode,
  replaceBboxInCurrentFileNode,
  selectBbox,
  unselectBbox,
  selectAllBboxes,
  unselectAllBboxes,
  removeSelectedBboxes,
  removeAllCurrentFileNodeBboxes,
} = currentFileNodeSlice.actions;
export const currentFileNodeReducer = currentFileNodeSlice.reducer;
