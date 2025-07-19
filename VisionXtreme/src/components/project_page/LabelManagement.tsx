import { Button } from "@mui/material";
import { MediumHeader } from "../common/Header";

export default function LabelManagement() {
    return (
        <div
            style={{ padding: "10px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}
        >
            <MediumHeader>Manage labels</MediumHeader>
            <Button variant="contained">Update labels</Button>
        </div>
    );
}
