import { useState } from "react";
import styles from "../../styles/MainPage.module.css";
import { FileTree } from "./FileTree";
import buildFileTree, { FileNode } from "../../utils/FileNode";
import { useAuth } from "../../hooks/useAuth";
import { updateLabels, uploadImagesInChunks } from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { getUpdateLabelsInfo, putFilesInChunks } from "../../utils/projectUtils";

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
    const { maxFileCount, maxBodySize, maxFileSize } = useSelector((state: RootState) => state.networkInfo);

    /**
     * Handles changes to the file input.
     * Builds a file tree structure from the selected files and updates the state.
     *
     * @param event - The file input change event.
     */
    function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
        const selectedImages = Array.from(event.target.files || []).filter((file) =>
            ["image/png", "image/jpeg"].includes(file.type),
        );
        const filteredImages: File[] = [];
        const ommitedImages: string[] = [];
        selectedImages.forEach((img) => {
            if (img.size > maxFileSize) {
                ommitedImages.push(img.webkitRelativePath);
            } else {
                filteredImages.push(img);
            }
        });
        if (ommitedImages.length > 0) {
            alert(
                `Following files were ommited due to exceeding maximum file size of ${maxFileSize} bytes:\n${ommitedImages.join(",\n")}`,
            );
        }
        setFiles(filteredImages);
        const fileTreeRoot = buildFileTree(filteredImages);
        setFileTreeRoot(fileTreeRoot);
    }

    async function handleSendImages() {
        if (!files || files.length === 0) {
            alert("No files selected.");
            return;
        }
        if (projectName) {
            const chunks = putFilesInChunks(files, maxFileCount, maxBodySize);
            callApi(uploadImagesInChunks, [projectName, chunks, token], () => alert("Images succesfully uploaded!"));
        }
    }

    function handleSendLabels() {
        if (!files || files.length === 0) {
            alert("No files selected.");
            return;
        }
        const updateLabelInfo = getUpdateLabelsInfo();
        if (projectName && updateLabelInfo) {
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
                onChange={handleImageChange}
                className={styles.fileInput}
                {...{ webkitdirectory: "", directory: "" }}
            />
            <button onClick={handleSendImages}>Send</button>
            <button onClick={handleSendLabels}>Send labels</button>
            <h3>Uploaded Files:</h3>
            {fileTreeRoot && <FileTree nodes={fileTreeRoot} />}
        </>
    );
}
