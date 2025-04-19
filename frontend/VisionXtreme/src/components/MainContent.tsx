import Sidebar from "./Sidebar";
import styles from "../styles/MainPage.module.css";
import ImageEdit from "./ImageEdit";
import { FileNode } from "../utils/FileNode";
import { useState } from "react";
import { Bbox } from "../utils/BBox";
import Grid from "@mui/material/Grid";

/**
 * The main content area of the application, combining a sidebar and an image editing component.
 *
 * @component
 */
export default function MainContent() {
  const [currentFileNode, setCurrentFileNode] = useState<FileNode>(new FileNode());
  const [globalBboxStorage, setGlobalBboxStorage] = useState<Map<string, Bbox[]>>(new Map());

  /**
   * Sets the current file node and ensures it is registered in the global Bbox storage.
   *
   * @param newNode - The new file node to set as current.
   */
  function setAndRegisterCurrentFileNode(newNode: FileNode): void {
    const filePath = newNode.filePath;
    setCurrentFileNode(newNode);
    if (!globalBboxStorage.has(filePath)) {
      addNewFileNodeToGlobalStorage(filePath);
    }
  }

  /**
   * Adds a new bounding box to the global storage for the specified file path.
   *
   * @param filePath - The path of the file the Bbox belongs to.
   * @param bbox - The bounding box to add.
   */
  function addBboxToGlobalStorage(filePath: string, bbox: Bbox): void {
    setGlobalBboxStorage((prev) => {
      const existingBboxes = prev.get(filePath) || [];
      const updatedMap = new Map(prev);
      updatedMap.set(filePath, [...existingBboxes, bbox]);
      return updatedMap;
    });
  }

  /**
   * Replaces an existing bounding box with a new one for a given file path in global storage.
   *
   * @param ilePath - The file path for which the Bbox is stored.
   * @param oldBbox - The existing bounding box to be replaced.
   * @param newBbox - The new bounding box to insert.
   * @throws Will throw an error if the file path is not found in the global storage.
   */
  function replaceBboxInGlobalStorage(filePath: string, oldBbox: Bbox, newBbox: Bbox): void {
    setGlobalBboxStorage((prev) => {
      const oldBboxes = prev.get(filePath);
      if (!oldBboxes) {
        throw new Error(`File path: '${filePath}' not found in global storage.`);
      }

      const updatedMap = new Map<string, Bbox[]>(prev);
      updatedMap.set(
        filePath,
        oldBboxes.map((b) => (b === oldBbox ? newBbox : b))
      );
      return updatedMap;
    });
  }

  /**
   * Removes a specific bounding box from the global storage for a given file path.
   *
   * @param filePath - The path of the file the Bbox belongs to.
   * @param bbox - The bounding box to remove.
   * @throws Will throw an error if the file path is not found in the global storage.
   */
  function removeBboxFromGlobalStorage(filePath: string, bbox: Bbox): void {
    setGlobalBboxStorage((prev) => {
      const oldBboxes = prev.get(filePath);
      if (!oldBboxes) {
        throw new Error(`File path: '${filePath}' not found in global storage.`);
      }

      const updatedMap = new Map(prev);
      updatedMap.set(
        filePath,
        [...oldBboxes].filter((b) => b !== bbox)
      );
      return updatedMap;
    });
  }

  /**
   * Initializes a new entry in the global storage for a file that doesn't yet have Bboxes.
   *
   * @param filePath - The path of the new file to register in global storage.
   */
  function addNewFileNodeToGlobalStorage(filePath: string): void {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(filePath, []);
      return updatedMap;
    });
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
          addBboxToGlobalStorage={addBboxToGlobalStorage}
          replaceBboxInGlobalStorage={replaceBboxInGlobalStorage}
          removeBboxFromGlobalStorage={removeBboxFromGlobalStorage}
        />
      </Grid>
    </Grid>
  );
}
