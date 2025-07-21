import Grid from "@mui/material/Grid";
import Sidebar from "./Sidebar";
import ImageEdit from "./ImageEdit";

/**
 * The main content area of the application, combining a sidebar and an image editing component.
 *
 * @component
 */
export default function MainContent() {
    return (
        <Grid container sx={{ height: "90%" }}>
            <Grid sx={{ height: "100%", overflow: "scroll" }} size={2}>
                <Sidebar />
            </Grid>
            <Grid size={10} sx={{ height: "100%" }}>
                <ImageEdit />
            </Grid>
        </Grid>
    );
}
