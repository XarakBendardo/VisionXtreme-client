import { Button } from "@mui/material";
import { MediumHeader } from "../common/Header";
import { useState } from "react";
import LabelManagementPopup from "./LabelManagementPopup";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { showMessage } from "../../store/reducerWrappers";
import SuspensableButton from "../common/SuspensableButton";

export default function LabelManagement() {
    const [open, setOpen] = useState(false);
    const changedFiles = useSelector((state: RootState) => state.projectStorage.changedFiles);

    function handleOpenClick() {
        if (changedFiles.length > 0) {
            showMessage("You have unsaved annotations. Please save them before updating labels.");
        } else {
            setOpen(true);
        }
    }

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
            <SuspensableButton text="Update labels" onClick={handleOpenClick} />
            <LabelManagementPopup open={open} setOpen={setOpen} />
        </div>
    );
}
