import { useState } from "react";
import styles from "../../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree, { FileNode } from "../../utils/FileNode";
import { useAuth } from "../../hooks/useAuth";
import { fetchApi, uploadFiles } from "../../network/api";

/**
 * Sidebar component for uploading and displaying a tree of files.
 * Allows users to select a directory of files which are then displayed in a hierarchical view.
 *
 * @component
 * @param props - Props containing the function to update the selected FileNode.
 */
export default function Sidebar() {
    const [fileTreeRoot, setFileTreeRoot] = useState<Record<string, FileNode> | null>(null);
    const [files, setFiles] = useState<File[]>([]);
    const { token } = useAuth();

    /**
     * Handles changes to the file input.
     * Builds a file tree structure from the selected files and updates the state.
     *
     * @param event - The file input change event.
     */
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(event.target.files || []);
        setFiles(selectedFiles);
        const fileTreeRoot = buildFileTree(selectedFiles);
        setFileTreeRoot(fileTreeRoot);
    };

    const handleSend = async () => {
        if (!files || files.length === 0) {
            alert("No files selected.");
            return;
        }

        try {
            const response = await uploadFiles("/test/upload", files, token);
            console.log(response);
        } catch (error) {
            console.error("Error uploading files:", error);
            alert("Error uploading files.");
        }
    };

    return (
        <>
            <input
                type="file"
                multiple
                onChange={handleFileChange}
                className={styles.fileInput}
                {...{ webkitdirectory: "", directory: "" }}
            />
            <button onClick={handleSend}>Send</button>
            <h3>Uploaded Files:</h3>
            {fileTreeRoot && <FileTree nodes={fileTreeRoot} />}
        </>
    );
}
