import { useTheme } from "@mui/material/styles";
import { Button } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import MenuDropdown from "../common/MenuDropdown";
import MenuItem from "@mui/material/MenuItem";
import logo from "../../images/logo.png";
import { RootState, store } from "../../store/store";
import { showMessage } from "../../store/reducerWrappers";
import { useApiCall } from "../../hooks/useApiCall";
import { getAnnotationsZip, runVLModel, updateAnnotations } from "../../network/service/projectService";
import useNonNullParams from "../../hooks/useNonNullParams";
import { useDispatch, useSelector } from "react-redux";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { downloadBlob, getUpdateAnnotationsInfo, isAnyProjectBlockingActionRunning } from "../../utils/projectUtils";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LabelManagementPopup from "./LabelManagementPopup";
import ProjectBlockingActionsInfo from "./ProjectBlockingActionsInfo";
import DetectionModelTrainingPopup from "./DetectionModelTrainingPopup";
import TrainingInfoPopup from "./TrainingInfoPopup";

export default function UpperBar() {
    const { logout } = useAuth();
    const theme = useTheme();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const { token } = useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [openLabelManagementPopup, setOpenLabelManagementPopup] = useState(false);
    const [openTrainingResultsPopup, setOpenTrainingResultsPopup] = useState(false);
    const [openTrainingInfoPopup, setOpenTrainingInfoPopup] = useState(false);

    const [isAnnotationZipFetching, setIsAnnotationZipFetching] = useState(false);

    const changedFiles = useSelector((state: RootState) => state.projectStorage.changedFiles);
    const projectStatusInfo = useSelector((state: RootState) => state.projectStorage.projectStatusInfo);
    const trainingResults = useSelector((state: RootState) => state.projectStorage.trainingResults);

    function handleRunVLModel() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running preannotation.");
        } else {
            showMessage("Running preannotation will overwrite all current work.", () => {
                callApi(runVLModel, [projectName, token], () => {
                    dispatch(projectStorageActions.setVlModelIsRunning({ isRunning: true }));
                });
            });
        }
    }

    function handleSaveAnnotations() {
        const updateAnnotationsInfo = getUpdateAnnotationsInfo();
        if (!updateAnnotationsInfo) {
            showMessage("You have no new changes to save.");
            return;
        }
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

    function handleOpenTrainingInfoPopup() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running training.");
        } else {
            setOpenTrainingInfoPopup(true);
        }
    }

    function handleExitProject() {
        dispatch(projectStorageActions.resetProjectState());
        navigate("/project-selection");
    }

    function handleUpdateLabels() {
        const changedFiles = store.getState().projectStorage.changedFiles;
        if (changedFiles.length > 0) {
            showMessage("You have unsaved annotations. Please save them before updating labels.");
        } else {
            setOpenLabelManagementPopup(true);
        }
    }

    function handleDownloadAnnotations() {
        setIsAnnotationZipFetching(true);
        callApi(getAnnotationsZip, [projectName, token], (blob) => {
            setIsAnnotationZipFetching(false);
            downloadBlob(blob, `${projectName}_annotations.zip`);
        });
    }

    return (
        <header
            style={{
                height: "10%",
                alignItems: "center",
                display: "flex",
                padding: "10px",
                justifyContent: "space-between",
                backgroundColor: theme.palette.background.paper,
            }}
        >
            <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    gap: "5px",
                    alignItems: "center",
                }}
            >
                <img src={logo} alt="Logo" style={{ width: "50px", height: "50px", borderRadius: "50%" }} />
                <MenuDropdown title="File">
                    <MenuItem onClick={handleSaveAnnotations} disabled={changedFiles.length === 0}>
                        Save
                    </MenuItem>
                    <MenuItem onClick={handleDownloadAnnotations} disabled={projectStatusInfo.isVlModelRunning}>
                        Download annotations
                    </MenuItem>
                    <MenuItem onClick={handleExitProject}>Exit project</MenuItem>
                </MenuDropdown>
                <Button
                    style={{ color: "white" }}
                    onClick={handleUpdateLabels}
                    disabled={isAnyProjectBlockingActionRunning(projectStatusInfo)}
                >
                    Label actions
                </Button>
                <MenuDropdown title="Model actions">
                    <MenuItem
                        onClick={handleRunVLModel}
                        disabled={isAnyProjectBlockingActionRunning(projectStatusInfo)}
                    >
                        Run preannotation
                    </MenuItem>
                    <MenuItem
                        onClick={handleOpenTrainingInfoPopup}
                        disabled={isAnyProjectBlockingActionRunning(projectStatusInfo)}
                    >
                        Train detection model
                    </MenuItem>
                    <MenuItem
                        onClick={() => setOpenTrainingResultsPopup(true)}
                        disabled={trainingResults === null || isAnyProjectBlockingActionRunning(projectStatusInfo)}
                    >
                        Open training results
                    </MenuItem>
                </MenuDropdown>
                {isAnyProjectBlockingActionRunning(projectStatusInfo) && <ProjectBlockingActionsInfo />}
                <LabelManagementPopup open={openLabelManagementPopup} setOpen={setOpenLabelManagementPopup} />
                <DetectionModelTrainingPopup open={openTrainingResultsPopup} setOpen={setOpenTrainingResultsPopup} />
                <TrainingInfoPopup open={openTrainingInfoPopup} setOpen={setOpenTrainingInfoPopup} />
            </div>
            <Button variant="outlined" color="inherit" style={{ borderRadius: "20px" }} onClick={logout}>
                Log out
            </Button>
        </header>
    );
}
