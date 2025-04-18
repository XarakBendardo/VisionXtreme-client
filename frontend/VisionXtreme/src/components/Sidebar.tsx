import { useState } from "react";
import styles from "../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree, { FileNode } from "../utils/FileNode";

type SideBarProps = {
  setCurrentFileNode: (node: FileNode) => void;
};

/**
 * Sidebar component for uploading and displaying a tree of files.
 * Allows users to select a directory of files which are then displayed in a hierarchical view.
 *
 * @component
 * @param props - Props containing the function to update the selected FileNode.
 */
export default function Sidebar({ setCurrentFileNode }: SideBarProps) {
  const [fileTreeRoot, setFileTreeRoot] = useState<Record<string, FileNode> | null>(null);

  /**
   * Handles changes to the file input.
   * Builds a file tree structure from the selected files and updates the state.
   *
   * @param event - The file input change event.
   */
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
        {...{ webkitdirectory: "", directory: "" }} // Enables directory selection
      />
      <h3>Uploaded Files:</h3>
      {fileTreeRoot && <FileTree nodes={fileTreeRoot} setCurrentFileNode={setCurrentFileNode} />}
    </div>
  );
}
