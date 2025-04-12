import Sidebar from "./Sidebar";
import styles from "../styles/MainPage.module.css";
import ImageEdit from "./ImageEdit";
import BBoxList from "./BBoxList";
import { useState } from "react";

export default function MainContent() {
  const [currentFileNode, setCurrentFileNode] = useState({
    type: "",
    file: null,
    bboxes: [],
    children: {},
  });

  const [globalBboxStorage, setGlobalBboxStorage] = useState(new Map());

  function setAndRegisterCurrentFileNode(newNode) {
    setCurrentFileNode(newNode);
    const filePath = newNode.file.webkitRelativePath;
    if (!globalBboxStorage.has(filePath)) {
      addNewFileNodeToGlobalStorage(filePath);
    }
  }

  function addBboxToGlobalStorage(filePath, bbox) {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(filePath, [...prev.get(filePath), bbox]);
      return updatedMap;
    });
  }

  function modifyBboxInGlobalStorage(filePath, oldBbox, newBbox) {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(
        filePath,
        [...prev.get(filePath)].map((b) => (b === oldBbox ? newBbox : b))
      );
      return updatedMap;
    });
  }

  function removeBboxFromGlobalStorage(filePath, bbox) {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(
        filePath,
        [...prev.get(filePath)].filter((b) => b !== bbox)
      );
      return updatedMap;
    });
  }

  function addNewFileNodeToGlobalStorage(fileName) {
    setGlobalBboxStorage((prev) => {
      const updatedMap = new Map(prev);
      updatedMap.set(fileName, []);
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
