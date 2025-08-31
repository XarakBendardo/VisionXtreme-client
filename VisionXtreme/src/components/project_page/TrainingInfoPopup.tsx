import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Typography,
    useTheme,
} from "@mui/material";
import { PopupProps } from "../../types";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";
import { useApiCall } from "../../hooks/useApiCall";
import { useAuth } from "../../hooks/useAuth";
import useNonNullParams from "../../hooks/useNonNullParams";
import { trainDetectionModel } from "../../network/service/projectService";
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { useDispatch } from "react-redux";
import { showMessage } from "../../store/reducerWrappers";

const minEpochsCount = 1;
const maxEpochsCount = 500;
const defaultEpochsCount = 5;

interface TrainingInfoPopupProps extends PopupProps {}

export default function TrainingInfoPopup({ open, setOpen }: TrainingInfoPopupProps) {
    const theme = useTheme();
    const [epochsCount, setEpochsCount] = useState(defaultEpochsCount);
    const { token } = useAuth();
    const { projectName } = useNonNullParams();
    const callApi = useApiCall();
    const dispatch = useDispatch();

    useEffect(() => {
        if (open) {
            setEpochsCount(defaultEpochsCount);
        }
    }, [open]);

    function handleClose() {
        setOpen(false);
    }

    function handleEpochsCountChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const newEpochsCount = Number(event.target.value);
        if (isNaN(newEpochsCount)) {
            return;
        } else if (newEpochsCount < minEpochsCount) {
            setEpochsCount(minEpochsCount);
        } else if (newEpochsCount > maxEpochsCount) {
            setEpochsCount(maxEpochsCount);
        } else {
            setEpochsCount(newEpochsCount);
        }
    }

    function handleStartTraining() {
        showMessage(
            "Starting new training will overwrite previous one. Download previous results if you wish to keep them.",
            () => {
                const trainingInfo = {
                    epochsCount: epochsCount,
                };

                callApi(trainDetectionModel, [projectName, trainingInfo, token], () => {
                    dispatch(projectStorageActions.setDetectionModelTrainingIsRunning({ isRunning: true }));
                });
                setOpen(false);
            },
        );
    }

    return (
        <Dialog
            open={open}
            closeAfterTransition={false} // to surpress aria-hidden warning
            sx={{
                "& .MuiDialog-paper": {
                    maxWidth: "400px",
                },
            }}
        >
            <DialogTitle
                variant="h6"
                style={{ backgroundColor: theme.palette.background.default, textAlign: "center" }}
            >
                Provide training parameters
            </DialogTitle>
            <DialogContent style={{ backgroundColor: theme.palette.background.default }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
                        <Typography width={"30%"}>Epochs:</Typography>
                        <TextField style={{ width: "70%" }} value={epochsCount} onChange={handleEpochsCountChange} />
                    </div>
                </div>
            </DialogContent>
            <DialogActions
                style={{
                    backgroundColor: theme.palette.background.default,
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                }}
            >
                <Button variant="outlined" onClick={handleClose}>
                    <CloseIcon />
                    Close
                </Button>
                <Button variant="contained" onClick={handleStartTraining}>
                    Start training
                </Button>
            </DialogActions>
        </Dialog>
    );
}
