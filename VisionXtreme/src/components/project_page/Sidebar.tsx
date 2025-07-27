import { useEffect, useState } from "react";
import { FileTree } from "./FileTree";
import { useAuth } from "../../hooks/useAuth";
import { getUserProjectImageNames, updateAnnotations, updateProjectLabels } from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { getUpdateLabelsInfo as getUpdateAnnotationsInfo, putFilesInChunks } from "../../utils/projectUtils";
import { useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { MediumHeader } from "../common/Header";
import buildFileTree from "../../utils/FileNode";

export default function Sidebar() {
    const { token } = useAuth();
    const callApi = useApiCall();
    const { projectName } = useParams();
    const fileTree = useSelector((state: RootState) => state.bboxStorage.fileNodeTree);
    const dispatch = useDispatch();

    useEffect(() => {
        if (projectName) {
            callApi(getUserProjectImageNames, [projectName, token], (fileNamesList) => {
                const fileTree = buildFileTree(fileNamesList);
                dispatch(bboxStorageActions.setFileNodeTree({ fileTree: fileTree }));
            });
        }
    }, []);

    function handleSendAnnotations() {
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
