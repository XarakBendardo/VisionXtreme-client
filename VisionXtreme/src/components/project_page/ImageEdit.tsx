import Grid from "@mui/material/Grid";
import BboxEdit from "./BboxEdit";
import ImgCanvas from "./ImgCanvas";

export default function ImageEdit() {
    return (
        <Grid container sx={{ display: "flex", height: "100%" }}>
            <Grid size={10} sx={{ height: "100%", overflow: "scroll" }}>
                <ImgCanvas />
            </Grid>
            <Grid size={2} sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <BboxEdit />
            </Grid>
        </Grid>
    );
}
