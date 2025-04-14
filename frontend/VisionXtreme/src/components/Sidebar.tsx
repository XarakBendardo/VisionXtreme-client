import { useState } from "react";
import styles from "../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree, { FileNode } from "../utils/FileNode";

type SideBarProps = {
  setCurrentFileNode: (node: FileNode) => void;
};

export default function Sidebar({ setCurrentFileNode }: SideBarProps) {
  const [fileTreeRoot, setFileTreeRoot] = useState<Record<string, FileNode> | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    const fileTreeRoot = buildFileTree(selectedFiles);
    setFileTreeRoot(fileTreeRoot);
  };

  return (
    <div className={styles.sidebar}>
      <input
        type="file"
        multiple
        onChange={handleFileChange}
        className={styles.fileInput}
        {...{ webkitdirectory: "", directory: "" }}
      />
      <h3>Uploaded Files:</h3>
      {fileTreeRoot && <FileTree nodes={fileTreeRoot} setCurrentFileNode={setCurrentFileNode} />}
    </div>
  );
}
