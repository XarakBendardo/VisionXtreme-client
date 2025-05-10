import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { Bbox } from "../utils/Bbox";
import { SelectedBboxesAction } from "./BboxEdit";
import { RootState } from "../store/store";
import { removeAllFileNodeBboxes, removeBboxes } from "../store/bbox_storage/bboxStorageSlice";
import styles from "../styles/MainPage.module.css";

type BboxEditOptionsProps = {
  selectedBboxes: Bbox[];
  dispatchSelectedBboxes: React.ActionDispatch<[action: SelectedBboxesAction]>;
};

export default function BboxEditOptions({ selectedBboxes, dispatchSelectedBboxes }: BboxEditOptionsProps) {
  const dispatch = useDispatch();
  const currentFileNodeFilePath = useSelector((state: RootState) => state.currentFileNode.filePath);

  function deleteSelectedBboxes() {
    dispatch(removeBboxes({ filePath: currentFileNodeFilePath, bboxes: selectedBboxes }));
    dispatchSelectedBboxes({ type: "unselect_all" });
  }

  function deleteAllFileNodeBboxes() {
    dispatch(removeAllFileNodeBboxes({ filePath: currentFileNodeFilePath }));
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
