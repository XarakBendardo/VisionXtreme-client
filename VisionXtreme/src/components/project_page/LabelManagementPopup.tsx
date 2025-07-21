import { Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItem, TextField } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { SmallHeader } from "../common/Header";

interface LabelManagementPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const padding = "15px";

export default function LabelManagementPopup({ open, setOpen }: LabelManagementPopupProps) {
    const labels = useSelector((state: RootState) => state.bboxStorage.bboxMetadata.labels);

    return (
        <Dialog
            open={open}
            sx={{
                "& .MuiDialog-paper": {
                    width: "400px",
                    margin: "auto",
                },
            }}
        >
            <DialogContent style={{ padding: padding }}>
                <SmallHeader>Edit labels</SmallHeader>
                <List style={{ width: "100%", maxHeight: "300px", overflowY: "scroll" }}>
                    {labels.map((l) => (
                        <ListItem>
                            <TextField
                                id={`label-text-field-${l}`}
                                value={l}
                                variant="outlined"
                                style={{ width: "100%" }}
                            />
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
                    />
                    <Button variant="contained">Add</Button>
                </div>
            </DialogContent>
            <DialogActions style={{ justifyContent: "space-between", padding: padding }}>
                <Button style={{ width: "100px" }} variant="outlined" onClick={() => setOpen(false)}>
                    Cancel
                </Button>
                <Button style={{ width: "100px" }} variant="contained">
                    Apply
                </Button>
            </DialogActions>
        </Dialog>
    );
}
