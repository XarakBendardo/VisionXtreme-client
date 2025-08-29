import { useEffect } from "react";
import { FileTree } from "./FileTree";
import { useAuth } from "../../hooks/useAuth";
import {
    getUserProjectImageNames,
    runVLModel,
    trainDetectionModel,
    updateAnnotations,
} from "../../network/service/projectService";
import { useApiCall } from "../../hooks/useApiCall";
import { useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { getUpdateLabelsInfo as getUpdateAnnotationsInfo } from "../../utils/projectUtils";
import { MediumHeader } from "../common/Header";
import buildFileTree from "../../utils/FileNode";
import useNonNullParams from "../../hooks/useNonNullParams";
import { showMessage } from "../../store/reducerWrappers";
import SuspensableButton from "../common/SuspensableButton";

export default function Sidebar() {
    const { token } = useAuth();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const fileTree = useSelector((state: RootState) => state.projectStorage.fileNodeTree);
    const dispatch = useDispatch();

    useEffect(() => {
        callApi(getUserProjectImageNames, [projectName, token], (fileNamesList) => {
            const fileTree = buildFileTree(fileNamesList);
            dispatch(projectStorageActions.setFileNodeTree({ fileTree: fileTree }));
        });
    }, []);

    function handleSaveAnnotations() {
        const updateAnnotationsInfo = getUpdateAnnotationsInfo();
        if (updateAnnotationsInfo) {
            callApi(
                updateAnnotations,
                [projectName, updateAnnotationsInfo, token],
                () => {
                    store.dispatch(projectStorageActions.clearChangedFiles());
                    showMessage("Annotations saved.");
                },
                (error) => showMessage(`Failed to update annotations due to error: ${error.message}`),
            );
        }
    }

    function handleRunVLModel() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running preannotation.");
        } else {
            callApi(runVLModel, [projectName, token], () => {
                dispatch(projectStorageActions.setVlModelIsRunning({ isVlModelRunning: true }));
            });
        }
    }

    function handleTrainDetectionModel() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running training.");
        } else {
            callApi(trainDetectionModel, [projectName, token], () => {
                dispatch(projectStorageActions.setVlModelIsRunning({ isVlModelRunning: true }));
            });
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
                <MediumHeader>{projectName}</MediumHeader>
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
                <SuspensableButton text="Save annotations" onClick={handleSaveAnnotations} />
                <SuspensableButton text="Run preannotation" onClick={handleRunVLModel} />
                <SuspensableButton text="Run model training" onClick={handleTrainDetectionModel} />
            </div>
        </div>
    );
}
