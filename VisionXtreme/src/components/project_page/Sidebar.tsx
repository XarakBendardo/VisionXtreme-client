import { useState } from "react";
import styles from "../../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree, { FileNode } from "../../utils/FileNode";
import { useAuth } from "../../hooks/useAuth";
import { updateLabels, uploadImagesInChunks } from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";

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
    const callApi = useApiCall();
    const projectName = useSelector((state: RootState) => state.userStorage.selectedProject);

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
        if (projectName) {
            const chunks = [];
            let bodySize = 0;
            let fileCount = 0;
            const maxFileCount = store.getState().networkInfo.maxFileCount;
            const maxBodySize = store.getState().networkInfo.maxBodySize;
            const maxFileSize = store.getState().networkInfo.maxFileSize;
            let currentChunk: File[] = [];

            let count = 0;

            for (const file of files) {
                ++count;
                if (file.size > maxFileSize) {
                    alert(`File ${file.name} exceeds file size limit of ${maxFileSize} bytes and will be omitted.`);
                } else if (fileCount < maxFileCount && bodySize + file.size <= maxBodySize) {
                    currentChunk.push(file);
                    bodySize += file.size;
                    fileCount++;
                } else {
                    chunks.push(currentChunk);
                    currentChunk = [file];
                    fileCount = 1;
                    bodySize = file.size;
                }
            }
            chunks.push(currentChunk);

            callApi(uploadImagesInChunks, [projectName, chunks, token], () => alert("Images succesfully uploaded!"));
        }
    };

    function handleSendLabels() {
        if (!files || files.length === 0) {
            alert("No files selected.");
            return;
        }
        const bboxStorage = store.getState().bboxStorage;
        const updateLabelInfo = Object.fromEntries(
            bboxStorage.changedFiles.map((fileName) => [
                fileName,
                bboxStorage.storage[fileName].map((bbox) => ({
                    classIdx: bbox.labelIndex,
                    xCenter: bbox.startX,
                    yCenter: bbox.startY,
                    width: bbox.rectWidth,
                    height: bbox.rectHeight,
                })),
            ]),
        );
        if (projectName) {
            callApi(
                updateLabels,
                [projectName, updateLabelInfo, token],
                () => store.dispatch(bboxStorageActions.clearChangedFiles()),
                (error) => alert(`Failed to update labels due to error: ${error.message}`),
            );
        }
    }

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
            <button onClick={handleSendLabels}>Send labels</button>
            <h3>Uploaded Files:</h3>
            {fileTreeRoot && <FileTree nodes={fileTreeRoot} />}
        </>
    );
}
