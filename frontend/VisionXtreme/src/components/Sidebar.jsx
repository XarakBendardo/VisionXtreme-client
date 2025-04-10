import { useState } from "react";
import styles from "../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree from "../utils/buildFileTree";

export default function Sidebar({ setCurrentImg, currentFileNodeRef }) {
  const [fileTreeRoot, setFileTreeRoot] = useState(null);

  const handleFileChange = (event) => {
    const selectedFiles = Array.from(event.target.files);
    const fileTreeRoot = buildFileTree(selectedFiles);
    setFileTreeRoot(fileTreeRoot);
  };

  return (
    <div className={styles.sidebar}>
      <input
        type="file"
        webkitdirectory="true"
        directory="true"
        multiple
        onChange={handleFileChange}
        className={styles.fileInput}
      />
      <h3>Uploaded Files:</h3>
      {fileTreeRoot && (
        <FileTree nodes={fileTreeRoot} setCurrentImg={setCurrentImg} currentFileNodeRef={currentFileNodeRef} />
      )}
    </div>
  );
}
