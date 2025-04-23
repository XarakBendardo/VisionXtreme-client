import { Box } from "@mui/material";
import { Bbox } from "../utils/BBox";
import { BboxStorageAction } from "../utils/BboxStorage";
import styles from "../styles/MainPage.module.css";

type BboxEditOptionsProps = {
  currentFileNodeFilePath: string;
  selectedBboxes: Bbox[];
  setSelectedBboxes: React.Dispatch<React.SetStateAction<Bbox[]>>;
  dispatchGlobalBboxStorage: React.ActionDispatch<[action: BboxStorageAction]>;
};

export default function BboxEditOptions({
  currentFileNodeFilePath,
  selectedBboxes,
  setSelectedBboxes,
  dispatchGlobalBboxStorage,
}: BboxEditOptionsProps) {
  function deleteSelectedBboxes() {
    dispatchGlobalBboxStorage({
      type: "remove_bboxes",
      data: { filePath: currentFileNodeFilePath, bboxes: selectedBboxes },
    });
    setSelectedBboxes([]);
  }
  return (
    <Box className={`${styles.borderPrimaryTop}`} height={"30%"}>
      <h3>Bounding Box Edit Options</h3>
      <button>Select all</button>
      <button>Unselect all</button>
      <button onClick={deleteSelectedBboxes}>Delete selected</button>
      <button>Delete all</button>
    </Box>
  );
}
