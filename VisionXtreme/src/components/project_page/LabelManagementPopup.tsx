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
import { projectStorageActions } from "../../store/slices/projectStorageSlice";
import { useEffect, useState } from "react";
import { NO_LABEL, EditedLabelInfo } from "../../types";
import { useApiCall } from "../../hooks/useApiCall";
import { getImageAnnotations, updateProjectLabels } from "../../network/service/projectService";
import { useAuth } from "../../hooks/useAuth";
import { annotations2Bboxes } from "../../utils/converters";
import useNonNullParams from "../../hooks/useNonNullParams";
import { infoStorageActions } from "../../store/slices/infoSlice";
import { showMessage } from "../../store/reducerWrappers";

interface LabelManagementPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const padding = "15px";
const MAX_LABEL_LENGHT = 100;

export default function LabelManagementPopup({ open, setOpen }: LabelManagementPopupProps) {
    const labelsInStore = useSelector((state: RootState) => state.projectStorage.bboxMetadata.labels);
    const [editedLabelsInfo, setEditedLabelsInfo] = useState<EditedLabelInfo[]>(
        labelsInStore.map((l) => ({ originalValue: l, currentValue: l })),
    );
    const [editedLabelInfo, setEditedLabelInfo] = useState<EditedLabelInfo | null>(null);
    const [newLabel, setNewLabel] = useState("New label");
    const dispatch = useDispatch();
    const callApi = useApiCall();
    const { projectName } = useNonNullParams();
    const { token } = useAuth();

    const theme = useTheme();

    useEffect(() => {
        setEditedLabelsInfo(labelsInStore.map((l) => ({ originalValue: l, currentValue: l })));
        setEditedLabelInfo(null);
    }, [open]);

    function labelExists(label: string) {
        for (const labelInfo of editedLabelsInfo) {
            if (labelInfo.currentValue === label) {
                return true;
            }
        }
        return false;
    }

    function handleAddNewLabel(label: string) {
        if (labelExists(label)) {
            showMessage(`Label '${label} already exists.`);
        } else {
            setEditedLabelsInfo([...editedLabelsInfo, { originalValue: NO_LABEL, currentValue: label }]);
        }
    }

    function handleDeleteLabel(label: string) {
        setEditedLabelsInfo((prev) => {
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
                showMessage(`Label '${editedLabelInfo.currentValue}' already exists.`);
                return;
            }
            setEditedLabelsInfo(
                editedLabelsInfo.map((l) => {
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
        const newLabels = editedLabelsInfo
            .filter((labelInfo) => labelInfo.originalValue === NO_LABEL)
            .map((labelInfo) => labelInfo.currentValue);

        const deletedLabels = editedLabelsInfo
            .filter((labelInfo) => labelInfo.currentValue === NO_LABEL)
            .map((labelInfo) => labelInfo.originalValue);

        const replacements = Object.fromEntries(
            editedLabelsInfo
                .filter(
                    (labelInfo) =>
                        labelInfo.currentValue !== NO_LABEL &&
                        labelInfo.originalValue !== NO_LABEL &&
                        labelInfo.currentValue !== labelInfo.originalValue,
                )
                .map((labelInfo) => [labelInfo.originalValue, labelInfo.currentValue]),
        ) as Record<string, string>;

        callApi(
            updateProjectLabels,
            [projectName, token, { labelsMapping: replacements, newLabels: newLabels, deletedLabels: deletedLabels }],
            (updatedLabels) => {
                dispatch(projectStorageActions.setLabels({ labels: updatedLabels }));
                dispatch(projectStorageActions.clearAllBboxes());
                const currentFileNode = store.getState().projectStorage.currentFileNode;
                if (currentFileNode.filePath !== "") {
                    callApi(getImageAnnotations, [projectName, currentFileNode.filePath, token], (annotations) =>
                        dispatch(
                            projectStorageActions.setCurrentFileNode({
                                ...currentFileNode,
                                bboxes: annotations2Bboxes(annotations),
                            }),
                        ),
                    );
                }
                showMessage("Labels succesfully updated.");
            },
        );

        setOpen(false);
    }

    function handleCancel() {
        setEditedLabelsInfo(labelsInStore.map((l) => ({ originalValue: l, currentValue: l })));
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
                    {editedLabelsInfo.map(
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
