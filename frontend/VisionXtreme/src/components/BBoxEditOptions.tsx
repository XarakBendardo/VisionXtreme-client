import styles from "../styles/MainPage.module.css";
import { Box } from "@mui/material";

export default function BboxEditOptions() {
  return (
    <Box className={`${styles.borderPrimaryTop}`} height={"30%"}>
      <h3>Bounding Box Edit Options</h3>
      <p>Here you can edit the bounding box options.</p>
    </Box>
  );
}
