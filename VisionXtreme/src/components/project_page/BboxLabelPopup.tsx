import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { Button, useTheme } from "@mui/material";
import { Bbox, generateBboxId } from "../../utils/Bbox";
import BboxLabelSelect from "./BboxLabelSelect";

interface BboxLabelPopupProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    bbox: Bbox;
}

export default function BboxLabelPopup({ open, setOpen, bbox }: BboxLabelPopupProps) {
    const theme = useTheme();

    return (
        <Dialog open={open}>
            <DialogTitle style={{ backgroundColor: theme.palette.background.default }}>
                {"Select annotation label"}
            </DialogTitle>
            <DialogContent style={{ backgroundColor: theme.palette.background.default, paddingTop: "10px" }}>
                <BboxLabelSelect bbox={bbox} bboxId={generateBboxId(bbox)} />
            </DialogContent>
            <DialogActions style={{ backgroundColor: theme.palette.background.default }}>
                <Button variant="contained" onClick={() => setOpen(false)}>
                    OK
                </Button>
            </DialogActions>
        </Dialog>
    );
}
