import Sidebar from "./Sidebar";
import styles from "../styles/MainPage.module.css";
import ImageEdit from "./ImageEdit";
import { FileNode } from "../utils/FileNode";
import { useState } from "react";
import { Bbox } from "../utils/BBox";

export default function MainContent() {
  const [currentFileNode, setCurrentFileNode] = useState<FileNode>(new FileNode());
  const [globalBboxStorage, setGlobalBboxStorage] = useState<Map<string, Bbox[]>>(new Map());

  function setAndRegisterCurrentFileNode(newNode: FileNode): void {
    const filePath = newNode.filePath;
    setCurrentFileNode(newNode);
    if (!globalBboxStorage.has(filePath)) {
      addNewFileNodeToGlobalStorage(filePath);
    }
  }

  function addBboxToGlobalStorage(filePath: string, bbox: Bbox): void {
    setGlobalBboxStorage((prev) => {
      const existingBboxes = prev.get(filePath) || [];
      const updatedMap = new Map(prev);
      updatedMap.set(filePath, [...existingBboxes, bbox]);
      return updatedMap;
    });
  }

  function modifyBboxInGlobalStorage(filePath: string, oldBbox: Bbox, newBbox: Bbox): void {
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

  function addNewFileNodeToGlobalStorage(filePath: string): void {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(filePath, []);
      return updatedMap;
    });
  }

  return (
    <div className={styles.mainContent}>
      <Sidebar setCurrentFileNode={setAndRegisterCurrentFileNode} />
      <ImageEdit
        currentFileNode={currentFileNode}
        globalBboxStorage={globalBboxStorage}
        addBboxToGlobalStorage={addBboxToGlobalStorage}
        modifyBboxInGlobalStorage={modifyBboxInGlobalStorage}
        removeBboxFromGlobalStorage={removeBboxFromGlobalStorage}
      />
    </div>
  );
}
