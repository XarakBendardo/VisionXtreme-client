import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Bbox, bboxEquals } from "../../utils/Bbox";
import { replaceBbox } from "../bbox_storage/bboxStorageSlice";

interface CurrentFileNodeState {
  filePath: string;
  fileURL: string;
  bboxes: Bbox[];
  // currentlyResizedBbox?: Bbox;
  selectedBboxes: Bbox[];
}

const initialState: CurrentFileNodeState = {
  filePath: "",
  fileURL: "",
  bboxes: [],
  // currentlyResizedBbox: undefined,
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
      // state.currentlyResizedBbox = undefined;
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
} = currentFileNodeSlice.actions;
export const currentFileNodeReducer = currentFileNodeSlice.reducer;
