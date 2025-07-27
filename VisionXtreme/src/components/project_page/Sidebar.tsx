import { useState } from "react";
import { FileTree } from "./FileTree";
import { useAuth } from "../../hooks/useAuth";
import { updateAnnotations, updateProjectLabels, uploadImagesInChunks } from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { getUpdateLabelsInfo as getUpdateAnnotationsInfo, putFilesInChunks } from "../../utils/projectUtils";
import { useParams } from "react-router-dom";
import { Button } from "@mui/material";
import DirectoryUploader from "./DirectoryUploader";
import { MediumHeader } from "../common/Header";
import buildFileTree from "../../utils/FileNode";

export default function Sidebar() {
    const [files, setFiles] = useState<File[]>([]);
    const { token } = useAuth();
    const callApi = useApiCall();
    const dispatch = useDispatch();
    const { projectName } = useParams();
    const { maxFileCount, maxBodySize, maxFileSize } = useSelector((state: RootState) => state.networkInfo);
    const fileTree = useSelector((state: RootState) => state.bboxStorage.fileNodeTree);

    function handleDirectoryChange(event: React.ChangeEvent<HTMLInputElement>) {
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
        dispatch(bboxStorageActions.setFileNodeTree({ fileTree: fileTreeRoot }));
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

    function handleSendAnnotations() {
        if (!files || files.length === 0) {
            alert("No files selected.");
            return;
        }
        const updateAnnotationsInfo = getUpdateAnnotationsInfo();
        if (projectName && updateAnnotationsInfo) {
            callApi(
                updateAnnotations,
                [projectName, updateAnnotationsInfo, token],
                () => store.dispatch(bboxStorageActions.clearChangedFiles()),
                (error) => alert(`Failed to update annotations due to error: ${error.message}`),
            );
        }
    }

    function handleSendLabels() {
        if (projectName) {
            callApi(updateProjectLabels, [projectName, store.getState().bboxStorage.bboxMetadata.labels, token], () =>
                console.log("Succesfully updated project labels!"),
            );
        }
    }

    return (
        <div
            style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", padding: "10px", gap: "10px" }}>
                <DirectoryUploader handleDirectoryChange={handleDirectoryChange} />
                <MediumHeader>Uploaded Files</MediumHeader>
            </div>
            <div
                style={{
                    flex: 1,
                    minHeight: 0, // Important to prevent overflow in flex layouts
                    overflow: "scroll",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                <FileTree nodes={fileTree} />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", padding: "10px" }}>
                <MediumHeader>Send work</MediumHeader>
                <Button variant="contained" onClick={handleSendImages}>
                    Send images
                </Button>
                <Button variant="contained" onClick={handleSendAnnotations}>
                    Send annotations
                </Button>
                <Button variant="contained" onClick={handleSendLabels}>
                    Send labels
                </Button>
            </div>
        </div>
    );
}
