import { Box } from "@mui/material";
import { useDispatch } from "react-redux";
import { bboxStorageActions } from "../store/bbox_storage/bboxStorageSlice";
import styles from "../styles/MainPage.module.css";

export default function BboxEditOptions() {
  const dispatch = useDispatch();

  function deleteSelectedBboxes() {
    dispatch(bboxStorageActions.removeSelectedBboxes());
  }

  function deleteAllFileNodeBboxes() {
    dispatch(bboxStorageActions.removeAllCurrentFileNodeBboxes());
  }

  return (
    <Box className={`${styles.borderPrimaryTop}`} height={"30%"}>
      <h3>Bounding Box Edit Options</h3>
      <button onClick={() => dispatch(bboxStorageActions.selectAllBboxes())}>Select all</button>
      <button onClick={() => dispatch(bboxStorageActions.unselectAllBboxes())}>Unselect all</button>
      <button onClick={deleteSelectedBboxes}>Delete selected</button>
      <button onClick={deleteAllFileNodeBboxes}>Delete all</button>
    </Box>
  );
}
