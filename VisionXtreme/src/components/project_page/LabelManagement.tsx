import { Button } from "@mui/material";
import { MediumHeader } from "../common/Header";
import { useState } from "react";
import LabelManagementPopup from "./LabelManagementPopup";

export default function LabelManagement() {
    const [open, setOpen] = useState(false);

    return (
        <div
            style={{
                padding: "10px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "20px",
                height: "100%",
            }}
        >
            <MediumHeader>Manage labels</MediumHeader>
            <Button variant="contained" onClick={() => setOpen(true)}>
                Update labels
            </Button>
            <LabelManagementPopup open={open} setOpen={setOpen} />
        </div>
    );
}
