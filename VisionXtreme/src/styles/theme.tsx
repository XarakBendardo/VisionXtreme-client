import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#1976d2",
        },
        background: {
            default: "aqua",
            paper: "rgb(18, 18, 18)",
        },
        text: {
            primary: "rgb(255, 255, 255)",
            secondary: "rgba(255, 255, 255, 0.7)",
        },
    },
});

export default theme;
