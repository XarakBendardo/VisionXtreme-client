import { useTheme } from "@mui/material/styles";
import { LargeHeader } from "../common/Header";

/**
 * Header component for the application.
 * @component
 */
export default function UpperBar() {
    const theme = useTheme();

    return (
        <header
            style={{
                height: "10%",
                alignItems: "center",
                display: "flex",
                backgroundColor: theme.palette.background.default,
            }}
        >
            <LargeHeader>VisionXtreme</LargeHeader>
        </header>
    );
}
