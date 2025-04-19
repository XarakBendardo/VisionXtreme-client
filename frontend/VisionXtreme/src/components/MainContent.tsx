import { useReducer, useState } from "react";
import Grid from "@mui/material/Grid";
import styles from "../styles/MainPage.module.css";
import Sidebar from "./Sidebar";
import ImageEdit from "./ImageEdit";
import { FileNode } from "../utils/FileNode";
import { Bbox } from "../utils/BBox";
import { bboxGlobalStorageReducer } from "../utils/BboxStorage";

/**
 * The main content area of the application, combining a sidebar and an image editing component.
 *
 * @component
 */
export default function MainContent() {
  const [currentFileNode, setCurrentFileNode] = useState<FileNode>(new FileNode());
  const [globalBboxStorage, dispatchGlobalBboxStorage] = useReducer(
    bboxGlobalStorageReducer,
    new Map<string, Bbox[]>()
  );

  /**
   * Sets the current file node and ensures it is registered in the global Bbox storage.
   *
   * @param newNode - The new file node to set as current.
   */
  function setAndRegisterCurrentFileNode(newNode: FileNode): void {
    const filePath = newNode.filePath;
    dispatchGlobalBboxStorage({ type: "add_file", data: { filePath } });
    setCurrentFileNode(newNode);
  }

  return (
    <Grid container height={"90%"}>
      <Grid className={`${styles.fullParentHeight} ${styles.borderPrimaryRight} ${styles.scrollable}`} size={2}>
        <Sidebar setCurrentFileNode={setAndRegisterCurrentFileNode} />
      </Grid>
      <Grid size={10} className={`${styles.fullParentHeight}`}>
        <ImageEdit
          currentFileNode={currentFileNode}
          globalBboxStorage={globalBboxStorage}
          dispatchGlobalBboxStorage={dispatchGlobalBboxStorage}
        />
      </Grid>
    </Grid>
  );
}
