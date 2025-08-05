import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    IconButton,
    List,
    ListItem,
    TextField,
    useTheme,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import { RootState, store } from "../../store/store";
import { SmallHeader } from "../common/Header";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { useEffect, useState } from "react";
import { NO_LABEL, EditedLabelInfo } from "../../types";
import { useApiCall } from "../../hooks/useApiCall";
import { getImageAnnotations, saveProject, updateProjectLabels } from "../../network/service/projectService";
import { useParams } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

interface LabelManagementPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const padding = "15px";
const MAX_LABEL_LENGHT = 100;

export default function LabelManagementPopup({ open, setOpen }: LabelManagementPopupProps) {
    const labelsInStore = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);
    const [labelsInState, setLabelsInState] = useState<EditedLabelInfo[]>(
        labelsInStore.map((l) => ({ originalValue: l, currentValue: l })),
    );
    const [editedLabelInfo, setEditedLabelInfo] = useState<EditedLabelInfo | null>(null);
    const [newLabel, setNewLabel] = useState("New label");
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useParams();
    const { token } = useAuth();

    const theme = useTheme();

    useEffect(() => {
        setLabelsInState(labelsInStore.map((l) => ({ originalValue: l, currentValue: l })));
        setEditedLabelInfo(null);
    }, [open]);

    function labelExists(label: string) {
        for (const labelInfo of labelsInState) {
            if (labelInfo.currentValue === label) {
                return true;
            }
        }
        return false;
    }

    function handleAddNewLabel(label: string) {
        if (labelExists(label)) {
            alert(`Label '${label} already exists.`);
        } else {
            setLabelsInState([...labelsInState, { originalValue: NO_LABEL, currentValue: label }]);
        }
    }

    function handleDeleteLabel(label: string) {
        setLabelsInState((prev) => {
            return prev
                .map((l) => (l.currentValue === label ? { ...l, currentValue: NO_LABEL } : l))
                .filter((l) => l.originalValue !== NO_LABEL || l.currentValue !== NO_LABEL);
        });
    }

    function handleEditedLabelChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        if (editedLabelInfo) {
            setEditedLabelInfo({ ...editedLabelInfo, currentValue: event.target.value });
        }
    }

    function handleApplyEditedLabelChanges() {
        if (editedLabelInfo && editedLabelInfo.currentValue !== "") {
            if (labelExists(editedLabelInfo.currentValue)) {
                alert(`Label '${editedLabelInfo.currentValue} already exists.`);
                return;
            }
            setLabelsInState(
                labelsInState.map((l) => {
                    if (l.currentValue === editedLabelInfo.originalValue) {
                        return { ...l, currentValue: editedLabelInfo.currentValue };
                    }
                    return l;
                }),
            );
        }
        setEditedLabelInfo(null);
    }

    function handleStartLabelEditing(label: string) {
        setEditedLabelInfo({ originalValue: label, currentValue: label });
    }

    function handleCancelLabelEditing() {
        setEditedLabelInfo(null);
    }

    function handleApply() {
        const newLabels = labelsInState
            .filter((labelInfo) => labelInfo.originalValue === NO_LABEL)
            .map((labelInfo) => labelInfo.currentValue);

        const deletedLabels = labelsInState
            .filter((labelInfo) => labelInfo.currentValue === NO_LABEL)
            .map((labelInfo) => labelInfo.originalValue);

        const replacements = Object.fromEntries(
            labelsInState
                .filter(
                    (labelInfo) =>
                        labelInfo.currentValue !== NO_LABEL &&
                        labelInfo.originalValue !== NO_LABEL &&
                        labelInfo.currentValue !== labelInfo.originalValue,
                )
                .map((labelInfo) => [labelInfo.originalValue, labelInfo.currentValue]),
        ) as Record<string, string>;

        if (projectName) {
            callApi(
                updateProjectLabels,
                [
                    projectName,
                    token,
                    { labelsMapping: replacements, newLabels: newLabels, deletedLabels: deletedLabels },
                ],
                (updatedLabels) => {
                    dispatch(bboxStorageActions.setLabels({ labels: updatedLabels }));
                    dispatch(bboxStorageActions.clearAllBboxes());
                    const currentFileNode = store.getState().bboxStorage.currentFileNode;
                    callApi(getImageAnnotations, [projectName, currentFileNode.filePath, token], (annotations) =>
                        dispatch(
                            bboxStorageActions.setCurrentFileNode({
                                ...currentFileNode,
                                bboxes: annotations.map((annotation) => ({
                                    startX: annotation.xCenter,
                                    startY: annotation.yCenter,
                                    rectWidth: annotation.width,
                                    rectHeight: annotation.height,
                                    label: updatedLabels[annotation.classIdx],
                                    isSelected: false,
                                })),
                            }),
                        ),
                    );
                },
            );
        }

        setOpen(false);
    }

    function handleCancel() {
        setLabelsInState(labelsInStore.map((l) => ({ originalValue: l, currentValue: l })));
        setOpen(false);
    }

    return (
        <Dialog
            open={open}
            sx={{
                "& .MuiDialog-paper": {
                    width: "400px",
                    margin: "auto",
                },
            }}
            closeAfterTransition={false} // to surpress aria-hidden warning
        >
            <DialogContent style={{ padding: padding, backgroundColor: theme.palette.background.default }}>
                <SmallHeader>Edit labels</SmallHeader>
                <List style={{ width: "100%", maxHeight: "300px", overflowY: "scroll" }}>
                    {labelsInState.map(
                        ({ currentValue }, index) =>
                            currentValue !== NO_LABEL && (
                                <ListItem key={index}>
                                    <TextField
                                        id={`label-text-field-${currentValue}`}
                                        value={
                                            currentValue === editedLabelInfo?.originalValue
                                                ? editedLabelInfo.currentValue
                                                : currentValue
                                        }
                                        variant="outlined"
                                        style={{ width: "100%" }}
                                        onChange={handleEditedLabelChange}
                                        disabled={currentValue !== editedLabelInfo?.originalValue}
                                        slotProps={{
                                            input: {
                                                endAdornment: currentValue === editedLabelInfo?.originalValue && (
                                                    <IconButton onClick={handleCancelLabelEditing}>
                                                        <CloseIcon />
                                                    </IconButton>
                                                ),
                                            },
                                            htmlInput: {
                                                maxLength: MAX_LABEL_LENGHT,
                                            },
                                        }}
                                    />
                                    {currentValue === editedLabelInfo?.originalValue ? (
                                        <IconButton onClick={handleApplyEditedLabelChanges}>
                                            <CheckIcon />
                                        </IconButton>
                                    ) : (
                                        <IconButton onClick={() => handleStartLabelEditing(currentValue)}>
                                            <EditIcon />
                                        </IconButton>
                                    )}
                                    <IconButton color="error" onClick={() => handleDeleteLabel(currentValue)}>
                                        <DeleteIcon />
                                    </IconButton>
                                </ListItem>
                            ),
                    )}
                </List>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <SmallHeader>Add new label</SmallHeader>
                    <TextField
                        id={`new-label-text-field`}
                        label="New label"
                        variant="outlined"
                        style={{ width: "100%" }}
                        onChange={(event) => setNewLabel(event.target.value)}
                        slotProps={{
                            htmlInput: {
                                maxLength: MAX_LABEL_LENGHT,
                            },
                        }}
                    />
                    <Button variant="contained" onClick={() => handleAddNewLabel(newLabel)}>
                        Add
                    </Button>
                </div>
            </DialogContent>
            <DialogActions
                style={{
                    justifyContent: "space-between",
                    padding: padding,
                    backgroundColor: theme.palette.background.default,
                }}
            >
                <Button style={{ width: "100px" }} variant="outlined" onClick={handleCancel}>
                    Cancel
                </Button>
                <Button style={{ width: "100px" }} variant="contained" onClick={handleApply}>
                    Apply
                </Button>
            </DialogActions>
        </Dialog>
    );
}
