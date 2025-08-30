import { useTheme } from "@mui/material/styles";
import { LargeHeader } from "../common/Header";
import { Button } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";
import MenuDropdown, { MenuOptionElementProps } from "../common/MenuDropdown";
import logo from "../../images/logo.png";
import { store } from "../../store/store";
import { showMessage } from "../../store/reducerWrappers";
import { useApiCall } from "../../hooks/useApiCall";
import { runVLModel, trainDetectionModel, updateAnnotations } from "../../network/service/projectService";
import useNonNullParams from "../../hooks/useNonNullParams";
import { useDispatch } from "react-redux";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { getUpdateLabelsInfo } from "../../utils/projectUtils";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import LabelManagementPopup from "./LabelManagementPopup";

export default function UpperBar() {
    const { logout } = useAuth();
    const theme = useTheme();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const { token } = useAuth();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [openLabelManagementPopup, setOpenLabelManagementPopup] = useState(false);

    function handleRunVLModel() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running preannotation.");
        } else {
            callApi(runVLModel, [projectName, token], () => {
                dispatch(projectStorageActions.setVlModelIsRunning({ isRunning: true }));
            });
        }
    }

    function handleSaveAnnotations() {
        const updateAnnotationsInfo = getUpdateLabelsInfo();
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

    function handleTrainDetectionModel() {
        const labels = store.getState().projectStorage.bboxMetadata.labels;
        if (labels.length === 0) {
            showMessage("You have not provided any labels yet. Add labels before running training.");
        } else {
            callApi(trainDetectionModel, [projectName, token], () => {
                dispatch(projectStorageActions.setDetectionModelTrainingIsRunning({ isRunning: true }));
            });
        }
    }

    function handleExitProject() {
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

    const fileActions: MenuOptionElementProps[] = [
        { optionText: "Save", optionOnClick: handleSaveAnnotations },
        { optionText: "Exit project", optionOnClick: handleExitProject },
    ];

    const labelsActions: MenuOptionElementProps[] = [
        { optionText: "Update labels", optionOnClick: handleUpdateLabels },
    ];

    const modelActions: MenuOptionElementProps[] = [
        {
            optionText: "Run preannotation",
            optionOnClick: handleRunVLModel,
        },
        { optionText: "Run detection model training", optionOnClick: handleTrainDetectionModel },
    ];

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
                <MenuDropdown title={"File"} options={fileActions} />
                <MenuDropdown title={"Labels actions"} options={labelsActions} />
                <MenuDropdown title={"Model actions"} options={modelActions} />
                <LabelManagementPopup open={openLabelManagementPopup} setOpen={setOpenLabelManagementPopup} />
            </div>
            <Button variant="outlined" style={{ borderRadius: "20px" }} onClick={logout}>
                Log out
            </Button>
        </header>
    );
}
