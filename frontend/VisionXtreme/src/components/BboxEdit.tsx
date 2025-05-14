import { useEffect, useReducer, useState } from "react";
import { useSelector } from "react-redux";
import BboxList from "./BboxList";
import { Bbox } from "../utils/Bbox";
import BboxEditOptions from "./BboxEditOptions";
import { RootState } from "../store/store";

export type SelectedBboxesAction =
  | { type: "select"; bbox: Bbox }
  | { type: "unselect"; bbox: Bbox }
  | { type: "select_all" }
  | { type: "unselect_all" };

export default function BboxEdit() {
  return (
    <>
      <BboxList />
      <BboxEditOptions />
    </>
  );
}
