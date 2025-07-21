import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#1976d2",
        },
        background: {
            paper: "rgb(18, 18, 18)",
            default: "rgb(26, 26, 26)",
        },
        text: {
            primary: "rgb(255, 255, 255)",
            secondary: "rgba(255, 255, 255, 0.7)",
        },
    },
});

export default theme;
