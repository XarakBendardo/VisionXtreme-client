import { Button, Typography } from "@mui/material";
import styles from "../../styles/MainPage.module.css";
import { MediumHeader } from "../common/Header";

export default function LabelManagement() {
    return (
        <div
            className={`${styles.borderPrimaryTop}`}
            style={{ padding: "10px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "20px" }}
        >
            <MediumHeader>Manage labels</MediumHeader>
            <Button variant="contained">Update labels</Button>
        </div>
    );
}
