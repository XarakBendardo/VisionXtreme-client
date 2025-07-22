import { useTheme } from "@mui/material/styles";
import { LargeHeader } from "../common/Header";
import { Button } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";

/**
 * Header component for the application.
 * @component
 */
export default function UpperBar() {
    const { logout } = useAuth();
    const theme = useTheme();

    return (
        <header
            style={{
                height: "10%",
                alignItems: "center",
                display: "flex",
                padding: "10px",
                justifyContent: "space-between",
                backgroundColor: theme.palette.background.paper,
            }}
        >
            <LargeHeader>VisionXtreme</LargeHeader>
            <Button variant="outlined" style={{ borderRadius: "20px" }} onClick={logout}>
                Log out
            </Button>
        </header>
    );
}
