import { Button, Dialog, DialogActions, DialogContent, IconButton, List, ListItem, TextField } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { SmallHeader } from "../common/Header";
import { bboxStorageActions } from "../../store/slices/bboxStorageSlice";
import { useState } from "react";

interface LabelManagementPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

interface EditedLabelInfo {
    originalValue: string;
    currentValue: string;
}

const padding = "15px";

export default function LabelManagementPopup({ open, setOpen }: LabelManagementPopupProps) {
    const labelsInStore = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);
    const [updatedLabels, setUpdatedLabels] = useState(labelsInStore);
    const [editedLabelInfo, setEditedLabelInfo] = useState<EditedLabelInfo | null>(null);

    const [old2new, setOld2New] = useState<Record<string, string>>(
        labelsInStore.reduce(
            (acc, curr) => {
                acc[curr] = curr;
                return acc;
            },
            {} as Record<string, string>,
        ),
    );
    const [new2old, setNew2Old] = useState<Record<string, string>>(
        labelsInStore.reduce(
            (acc, curr) => {
                acc[curr] = curr;
                return acc;
            },
            {} as Record<string, string>,
        ),
    );
    const [newLabel, setNewLabel] = useState("New label");

    function handleAddNewLabel(label: string) {
        if (updatedLabels.includes(label)) {
            alert(`Label '${label} already exists.`);
            return;
        }
        setUpdatedLabels([...updatedLabels, label]);
    }

    function updateLabel(oldLabel: string, newLabel: string) {}

    function handleDeleteLabel(label: string) {
        setUpdatedLabels(updatedLabels.filter((l) => l !== label));
    }

    function handleCancel() {
        setOpen(false);
        setUpdatedLabels(labelsInStore);
    }

    function handleEditedLabelChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        if (editedLabelInfo) {
            setEditedLabelInfo({ ...editedLabelInfo, currentValue: event.target.value });
        }
    }

    function handleApplyEditedLabelChanges() {
        if (editedLabelInfo && editedLabelInfo.currentValue !== "") {
            setUpdatedLabels(
                updatedLabels.map((l) => (l === editedLabelInfo.originalValue ? editedLabelInfo.currentValue : l)),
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

    function handleApply() {}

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
            <DialogContent style={{ padding: padding }}>
                <SmallHeader>Edit labels</SmallHeader>
                <List style={{ width: "100%", maxHeight: "300px", overflowY: "scroll" }}>
                    {updatedLabels.map((l, index) => (
                        <ListItem key={index}>
                            <TextField
                                id={`label-text-field-${l}`}
                                value={l === editedLabelInfo?.originalValue ? editedLabelInfo.currentValue : l}
                                variant="outlined"
                                style={{ width: "100%" }}
                                onChange={handleEditedLabelChange}
                                disabled={l !== editedLabelInfo?.originalValue}
                                slotProps={{
                                    input: {
                                        endAdornment: l === editedLabelInfo?.originalValue && (
                                            <IconButton onClick={handleCancelLabelEditing}>
                                                <CloseIcon />
                                            </IconButton>
                                        ),
                                    },
                                }}
                            />
                            {l === editedLabelInfo?.originalValue ? (
                                <IconButton onClick={handleApplyEditedLabelChanges}>
                                    <CheckIcon />
                                </IconButton>
                            ) : (
                                <IconButton onClick={() => handleStartLabelEditing(l)}>
                                    <EditIcon />
                                </IconButton>
                            )}
                            <IconButton color="error" onClick={() => handleDeleteLabel(l)}>
                                <DeleteIcon />
                            </IconButton>
                        </ListItem>
                    ))}
                </List>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <SmallHeader>Add new label</SmallHeader>
                    <TextField
                        id={`new-label-text-field`}
                        label="New label"
                        variant="outlined"
                        style={{ width: "100%" }}
                        onChange={(event) => setNewLabel(event.target.value)}
                    />
                    <Button variant="contained" onClick={() => handleAddNewLabel(newLabel)}>
                        Add
                    </Button>
                </div>
            </DialogContent>
            <DialogActions style={{ justifyContent: "space-between", padding: padding }}>
                <Button style={{ width: "100px" }} variant="outlined" onClick={handleCancel}>
                    Cancel
                </Button>
                <Button style={{ width: "100px" }} variant="contained">
                    Apply
                </Button>
            </DialogActions>
        </Dialog>
    );
}
