import { Box } from "@mui/material";
import { Bbox } from "../utils/Bbox";
import { BboxStorageAction } from "../utils/BboxStorage";
import { SelectedBboxesAction } from "./BboxEdit";
import styles from "../styles/MainPage.module.css";

type BboxEditOptionsProps = {
  currentFileNodeFilePath: string;
  selectedBboxes: Bbox[];
  dispatchSelectedBboxes: React.ActionDispatch<[action: SelectedBboxesAction]>;
  dispatchGlobalBboxStorage: React.ActionDispatch<[action: BboxStorageAction]>;
};

export default function BboxEditOptions({
  currentFileNodeFilePath,
  selectedBboxes,
  dispatchSelectedBboxes,
  dispatchGlobalBboxStorage,
}: BboxEditOptionsProps) {
  function deleteSelectedBboxes() {
    dispatchGlobalBboxStorage({
      type: "remove_bboxes",
      data: { filePath: currentFileNodeFilePath, bboxes: selectedBboxes },
    });
    dispatchSelectedBboxes({ type: "unselect_all" });
  }

  function deleteAllFileNodeBboxes() {
    dispatchGlobalBboxStorage({
      type: "remove_all",
      data: { filePath: currentFileNodeFilePath },
    });
    dispatchSelectedBboxes({ type: "unselect_all" });
  }

  function selectAllBboxes() {
    dispatchSelectedBboxes({ type: "select_all" });
  }
  function unselectAllBboxes() {
    dispatchSelectedBboxes({ type: "unselect_all" });
  }

  return (
    <Box className={`${styles.borderPrimaryTop}`} height={"30%"}>
      <h3>Bounding Box Edit Options</h3>
      <button onClick={selectAllBboxes}>Select all</button>
      <button onClick={unselectAllBboxes}>Unselect all</button>
      <button onClick={deleteSelectedBboxes}>Delete selected</button>
      <button onClick={deleteAllFileNodeBboxes}>Delete all</button>
    </Box>
  );
}
