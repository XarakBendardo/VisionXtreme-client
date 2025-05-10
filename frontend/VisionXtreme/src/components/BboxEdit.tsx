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
  const [selectedBboxes, dispatchSelectedBboxes] = useReducer(selectedBboxesReducer, []);

  const currentFileNode = useSelector((state: RootState) => state.currentFileNode);

  useEffect(() => {
    dispatchSelectedBboxes({ type: "unselect_all" });
  }, [currentFileNode]);

  function selectedBboxesReducer(prev: Bbox[], action: SelectedBboxesAction): Bbox[] {
    switch (action.type) {
      case "select":
        return [...prev, action.bbox];
      case "unselect":
        return prev.filter((bbox) => bbox !== action.bbox);
      case "select_all":
        return [...currentFileNode.bboxes];
      case "unselect_all":
        return [];
      default:
        return prev;
    }
  }

  return (
    <>
      <BboxList selectedBboxes={selectedBboxes} dispatchSelectedBboxes={dispatchSelectedBboxes} />
      <BboxEditOptions selectedBboxes={selectedBboxes} dispatchSelectedBboxes={dispatchSelectedBboxes} />
    </>
  );
}
