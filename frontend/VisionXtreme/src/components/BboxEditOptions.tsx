import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import {
  removeAllCurrentFileNodeBboxes,
  removeSelectedBboxes,
  selectAllBboxes,
  unselectAllBboxes,
} from "../store/current_filenode/currentFileNodeSlice";
import styles from "../styles/MainPage.module.css";
import { setFileNodeBboxes } from "../store/bbox_storage/bboxStorageSlice";
import { store } from "../store/store";

export default function BboxEditOptions() {
  const dispatch = useDispatch();
  const currentFileNodeFilePath = useSelector((state: RootState) => state.currentFileNode.filePath);

  function deleteSelectedBboxes() {
    dispatch(removeSelectedBboxes());
    dispatch(setFileNodeBboxes({ filePath: currentFileNodeFilePath, bboxes: store.getState().currentFileNode.bboxes }));
  }

  function deleteAllFileNodeBboxes() {
    dispatch(removeAllCurrentFileNodeBboxes());
    dispatch(setFileNodeBboxes({ filePath: currentFileNodeFilePath, bboxes: [] }));
  }

  return (
    <Box className={`${styles.borderPrimaryTop}`} height={"30%"}>
      <h3>Bounding Box Edit Options</h3>
      <button onClick={() => dispatch(selectAllBboxes())}>Select all</button>
      <button onClick={() => dispatch(unselectAllBboxes())}>Unselect all</button>
      <button onClick={deleteSelectedBboxes}>Delete selected</button>
      <button onClick={deleteAllFileNodeBboxes}>Delete all</button>
    </Box>
  );
}
