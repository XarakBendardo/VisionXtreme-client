import { Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { removeAllFileNodeBboxes, removeBboxes } from "../store/bbox_storage/bboxStorageSlice";
import { selectAllBboxes, unselectAllBboxes } from "../store/current_filenode/currentFileNodeSlice";
import styles from "../styles/MainPage.module.css";

export default function BboxEditOptions() {
  const dispatch = useDispatch();
  const currentFileNodeFilePath = useSelector((state: RootState) => state.currentFileNode.filePath);
  const selectedBboxes = useSelector((state: RootState) => state.currentFileNode.selectedBboxes);

  function deleteSelectedBboxes() {
    dispatch(removeBboxes({ filePath: currentFileNodeFilePath, bboxes: selectedBboxes }));
    dispatch(unselectAllBboxes());
  }

  function deleteAllFileNodeBboxes() {
    dispatch(removeAllFileNodeBboxes({ filePath: currentFileNodeFilePath }));
    dispatch(unselectAllBboxes());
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
