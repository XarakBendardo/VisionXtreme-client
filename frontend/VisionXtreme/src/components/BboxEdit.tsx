import { useEffect, useReducer, useState } from "react";
import BboxList from "./BboxList";
import { Bbox } from "../utils/Bbox";
import BboxEditOptions from "./BboxEditOptions";
import { BboxStorageAction } from "../utils/BboxStorage";

type BboxEditProps = {
  currentFileNodeFilePath: string;
  currentFileNodeBboxes: Bbox[];
  dispatchGlobalBboxStorage: React.ActionDispatch<[action: BboxStorageAction]>;
};

export type SelectedBboxesAction =
  | { type: "select"; bbox: Bbox }
  | { type: "unselect"; bbox: Bbox }
  | { type: "select_all" }
  | { type: "unselect_all" };

export default function BboxEdit({
  currentFileNodeFilePath,
  currentFileNodeBboxes,
  dispatchGlobalBboxStorage,
}: BboxEditProps) {
  const [selectedBboxes, dispatchSelectedBboxes] = useReducer(selectedBboxesReducer, []);

  useEffect(() => {
    dispatchSelectedBboxes({ type: "unselect_all" });
  }, [currentFileNodeFilePath]);

  function selectedBboxesReducer(prev: Bbox[], action: SelectedBboxesAction): Bbox[] {
    switch (action.type) {
      case "select":
        return [...prev, action.bbox];
      case "unselect":
        return prev.filter((bbox) => bbox !== action.bbox);
      case "select_all":
        return [...currentFileNodeBboxes];
      case "unselect_all":
        return [];
      default:
        return prev;
    }
  }

  return (
    <>
      <BboxList
        currentFileNodeBboxes={currentFileNodeBboxes}
        selectedBboxes={selectedBboxes}
        dispatchSelectedBboxes={dispatchSelectedBboxes}
      />
      <BboxEditOptions
        currentFileNodeFilePath={currentFileNodeFilePath}
        selectedBboxes={selectedBboxes}
        dispatchSelectedBboxes={dispatchSelectedBboxes}
        dispatchGlobalBboxStorage={dispatchGlobalBboxStorage}
      />
    </>
  );
}
