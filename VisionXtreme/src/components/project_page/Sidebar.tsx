import { useState } from 'react';
import styles from '../../styles/MainPage.module.css';
import { FileTree } from './FileTree';
import buildFileTree, { FileNode } from '../../utils/FileNode';

/**
 * Sidebar component for uploading and displaying a tree of files.
 * Allows users to select a directory of files which are then displayed in a hierarchical view.
 *
 * @component
 * @param props - Props containing the function to update the selected FileNode.
 */
export default function Sidebar() {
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
        <>
            <input
                type="file"
                multiple
                onChange={handleFileChange}
                className={styles.fileInput}
                {...{ webkitdirectory: '', directory: '' }}
            />
            <h3>Uploaded Files:</h3>
            {fileTreeRoot && <FileTree nodes={fileTreeRoot} />}
        </>
    );
}
